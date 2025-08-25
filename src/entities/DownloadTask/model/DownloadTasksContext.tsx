import { filterQueryData, toast, useToggleState } from '@ecom-web/react-backoffice-ui'
import noop from 'lodash/noop'
import {
  type FC,
  type PropsWithChildren,
  type ReactElement,
  createContext,
  useCallback,
  useMemo,
  useState,
} from 'react'
import { useUpdateEffect } from 'react-use'

import { SrmDownloadTaskStatus, SrmErrorCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ToastWithLink } from 'src/shared/ui/ToastWithLink'

import { useGetDownloadTasksQuery } from '../api'
import { I18N_ROOT_KEY, POLL_INTERVAL } from '../config/consts'
import { getToastId } from '../lib/getToastId'
import { useDownloadFile } from '../lib/useDownloadFile'

const PENDING_TOAST_DURATION = 10_000

type StatusType = 'idle' | 'success' | 'fail' | 'loading'
type ErrorHandlerType = (params?: { onRetry(): Promise<void> }) => void

interface DownloadTasksContextType {
  status: StatusType
  onAddDownloadTask(id: string): void
  onCancel(id: string): void
  onChangeStatus(status: StatusType): void
  onError: ErrorHandlerType
  openModal(): void
}

export const DownloadTasksContext = createContext<DownloadTasksContextType>({
  status: 'idle',
  onAddDownloadTask: noop,
  onCancel: noop,
  onChangeStatus: noop,
  onError: noop,
  openModal: noop,
})

type DownloadTasksContextProviderPropsType = PropsWithChildren<{
  onRetryRequest(id: string): Promise<void>
  renderModal(params: { onClose: () => void }): ReactElement | null
}>

export const DownloadTasksContextProvider: FC<DownloadTasksContextProviderPropsType> = ({
  children,
  onRetryRequest,
  renderModal,
}) => {
  const [status, setStatus] = useState<StatusType>('idle')
  const [pendingIds, setPendingIds] = useState<string[]>([])
  const { data, refetch } = useGetDownloadTasksQuery({
    pollInterval: POLL_INTERVAL,
    skip: !pendingIds.length,
  })
  const { value: isModalOpened, on: openModal, off: closeModal } = useToggleState(false)
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.DownloadTasksContext`)
  const onDownload = useDownloadFile()

  const onAddDownloadTask = useCallback(
    (id: string) => {
      toast.remove(getToastId(id))
      setPendingIds((pendingIds) => [...pendingIds, id])
      setStatus('loading')

      const toastId = toast.info(
        <ToastWithLink
          linkText={t('buttons.openModal')}
          mainText={t('messages.pending')}
          onLinkClick={() => {
            openModal()
            toast.remove(toastId)
          }}
        />,
        {
          id: getToastId(id),
          duration: PENDING_TOAST_DURATION,
        },
      )

      void refetch()
    },
    [openModal, refetch, t],
  )

  const showErrorToast = useCallback(
    ({ id, message = t('messages.failed'), onRetry }: { id?: string; message?: string; onRetry?(): void }) => {
      const toastId = toast.error(
        <ToastWithLink
          linkText={t('buttons.retry')}
          mainText={message}
          onLinkClick={
            onRetry
              ? () => {
                  toast.remove(toastId)
                  onRetry()
                }
              : undefined
          }
        />,
        {
          id,
        },
      )
    },
    [t],
  )

  const onError: ErrorHandlerType = useCallback(
    (params) => {
      const { onRetry } = params ?? {}

      setStatus('fail')
      showErrorToast({ onRetry })
    },
    [showErrorToast],
  )

  const onRetry = useCallback(
    async (id: string) => {
      try {
        await onRetryRequest(id)
        onAddDownloadTask(id)
      } catch {
        onError()
      }
    },
    [onAddDownloadTask, onError, onRetryRequest],
  )

  const onCancel = useCallback(
    (id: string) => {
      toast.remove(getToastId(id))
      if (pendingIds.length <= 1) {
        setStatus('idle')
      }
      setPendingIds((ids) => ids.filter((itemId) => itemId !== id))
    },
    [pendingIds.length],
  )

  useUpdateEffect(() => {
    const downloadTasks = filterQueryData(data?.srmDownloadTasks)

    downloadTasks.forEach(({ id, status: downloadTaskStatus, link, error }) => {
      if (
        !pendingIds.includes(id) ||
        ![SrmDownloadTaskStatus.FINISHED, SrmDownloadTaskStatus.FAILED].includes(downloadTaskStatus)
      ) {
        return
      }

      setPendingIds((pendingIds) => pendingIds.filter((pendingId) => pendingId !== id))
      toast.remove(getToastId(id))

      if (downloadTaskStatus === SrmDownloadTaskStatus.FINISHED && link) {
        if (pendingIds.length === 1 && status !== 'fail') {
          setStatus('success')
        }

        void onDownload(link)
      }

      if (downloadTaskStatus === SrmDownloadTaskStatus.FAILED) {
        const isTooManyLinesError = error?.code && error.code === SrmErrorCode.TOO_MANY_LINES
        const message = isTooManyLinesError
          ? t(`messages.errors.${error.code as SrmErrorCode.TOO_MANY_LINES}`)
          : t('messages.failed')

        setStatus('fail')
        showErrorToast({
          id: getToastId(id),
          message,
          onRetry: isTooManyLinesError ? undefined : () => onRetry(id),
        })
      }
    })
  }, [data])

  const value = useMemo(
    () => ({
      status,
      onChangeStatus: setStatus,
      onAddDownloadTask,
      onCancel,
      onError,
      openModal,
    }),
    [onAddDownloadTask, onCancel, onError, openModal, status],
  )

  return (
    <DownloadTasksContext.Provider value={value}>
      {children}

      {isModalOpened && renderModal({ onClose: closeModal })}
    </DownloadTasksContext.Provider>
  )
}
