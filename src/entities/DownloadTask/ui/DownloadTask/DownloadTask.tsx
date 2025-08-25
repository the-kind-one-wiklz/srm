import { Button, EllipsisTooltip, Flex, GappedFlex, Loader, Text } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as CheckIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/check_default_fill.svg'
import { ReactComponent as CancelledIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/close-square_default.svg'
import { ReactComponent as ErrorIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/ico_danger_triangle.svg'
import { type FC, useCallback } from 'react'

import { SrmDownloadTaskStatus, SrmErrorCode } from 'src/__generated__/globalTypes'
import { downloadFile } from 'src/shared/lib/downloadFile'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { removeFileExtension } from 'src/shared/lib/removeFileExtension'

import type { DownloadTaskFragment } from '../../api'
import { I18N_ROOT_KEY } from '../../config/consts'
import { useFormattedFileSize } from '../../lib/useFormattedFileSize/useFormattedFileSize'

import styles from './DownloadTask.scss'

const CANCEL_AVAILABLE_STATUSES = [SrmDownloadTaskStatus.IN_PROGRESS, SrmDownloadTaskStatus.PENDING]
const RETRY_AVAILABLE_STATUSES = [SrmDownloadTaskStatus.FAILED, SrmDownloadTaskStatus.CANCELLED]

const dateFieldsMap = {
  [SrmDownloadTaskStatus.CANCELLED]: 'failedAt',
  [SrmDownloadTaskStatus.FAILED]: 'failedAt',
  [SrmDownloadTaskStatus.IN_PROGRESS]: 'startedAt',
  [SrmDownloadTaskStatus.PENDING]: 'plannedAt',
  [SrmDownloadTaskStatus.FINISHED]: 'finishedAt',
  [SrmDownloadTaskStatus.DOWNLOADED]: 'finishedAt',
} as const

interface DownloadTaskPropsType {
  task: DownloadTaskFragment
  onCancel?(): void
  onRetry?(): void
}

export const DownloadTask: FC<DownloadTaskPropsType> = ({ task, onCancel, onRetry }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.DownloadTask`)
  const getFormattedFileSize = useFormattedFileSize()

  const { error, fileSize, name, link, status } = task

  const isTooManyLinesError = error?.code === SrmErrorCode.TOO_MANY_LINES
  const isCancelAvailable = CANCEL_AVAILABLE_STATUSES.includes(status)
  const isRetryAvailable = RETRY_AVAILABLE_STATUSES.includes(status) && !isTooManyLinesError

  const renderIcon = useCallback(() => {
    switch (status) {
      case SrmDownloadTaskStatus.IN_PROGRESS:
      case SrmDownloadTaskStatus.PENDING:
        return <Loader size="small" />
      case SrmDownloadTaskStatus.FINISHED:
        return <CheckIcon className="icon_color_success" />
      case SrmDownloadTaskStatus.FAILED:
        return <ErrorIcon className="icon_color_error" />
      case SrmDownloadTaskStatus.CANCELLED:
        return <CancelledIcon className={styles.CancelledIcon} />
    }
  }, [status])

  const renderStatusText = useCallback(() => {
    const text = t(`status.${status}`)

    return text ? (
      <Text className={styles.StatusText} size="p2">
        {text}
        {isTooManyLinesError && '.'}
      </Text>
    ) : null
  }, [isTooManyLinesError, status, t])

  const onDownload = useCallback(() => {
    if (!link) {
      return
    }

    downloadFile(link)
  }, [link])

  return (
    <GappedFlex alignItems="center" gapSize="small" justifyContent="space-between">
      <GappedFlex className={styles.Content} gapSize="small">
        <Flex alignItems="center" className={styles.IconContainer} justifyContent="center">
          {renderIcon()}
        </Flex>
        <div className="over_hide flex_1 ">
          <GappedFlex alignItems="center" gapSize="small">
            <div className={styles.Name}>
              <EllipsisTooltip placement="top">{removeFileExtension(name)}</EllipsisTooltip>
            </div>
            {renderStatusText()}
          </GappedFlex>
          {isTooManyLinesError && <Text size="p2">{t('errors.TOO_MANY_LINES')}</Text>}
        </div>
        <Text color="gray-light" size="p2">
          {t('date', { date: task[dateFieldsMap[task.status]] ?? task.plannedAt })}
        </Text>
        {!!fileSize && (
          <Text color="gray-light" size="p2">
            {getFormattedFileSize(fileSize)}
          </Text>
        )}
      </GappedFlex>
      <Flex className={styles.ButtonsContainer} justifyContent="flex-end">
        {status === SrmDownloadTaskStatus.FINISHED && link && (
          <Button color="ghost" size="small" onClick={onDownload}>
            {t('downloadButton')}
          </Button>
        )}
        {isCancelAvailable && (
          <Button color="ghost" size="small" onClick={onCancel}>
            {t('cancelButton')}
          </Button>
        )}
        {isRetryAvailable && (
          <Button color="ghost" size="small" onClick={onRetry}>
            {t('retryButton')}
          </Button>
        )}
      </Flex>
    </GappedFlex>
  )
}
