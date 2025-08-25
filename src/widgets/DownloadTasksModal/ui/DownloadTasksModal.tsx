import {
  EmptyState,
  Flex,
  Loader,
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  filterQueryData,
} from '@ecom-web/react-backoffice-ui'
import { type FC, Fragment, type ReactElement, useCallback, useMemo } from 'react'

import { DownloadTask, useDownloadTasksContext, useGetDownloadTasksQuery } from 'src/entities/DownloadTask'
import { useCancelDownloadTaskMutation } from 'src/features/downloadTask/cancelDownloadTask'
import { useRetryDownloadTaskMutation } from 'src/features/downloadTask/retryDownloadTask'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY, POLL_INTERVAL } from '../config/consts'

import styles from './DownloadTasksModal.scss'

interface DownloadTasksModalPropsType {
  onClose: () => void
}

export const DownloadTasksModal: FC<DownloadTasksModalPropsType> = ({ onClose }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const { data, loading } = useGetDownloadTasksQuery({
    pollInterval: POLL_INTERVAL,
    fetchPolicy: 'network-only',
  })
  const { status, onChangeStatus, onCancel, onAddDownloadTask } = useDownloadTasksContext()
  const [cancelDownloadTask] = useCancelDownloadTaskMutation({
    onCompleted: (data) => {
      onCancel(data.srmCancelDownloadTask.id)
    },
  })
  const [retryDownloadTask] = useRetryDownloadTaskMutation({
    onCompleted: (data) => {
      onAddDownloadTask(data.srmRetryDownloadTask.id)
    },
  })

  const handleClose = useCallback(() => {
    if (status !== 'loading') {
      onChangeStatus('idle')
    }
    onClose()
  }, [onChangeStatus, onClose, status])

  const downloadTasks = useMemo(() => filterQueryData(data?.srmDownloadTasks), [data])

  const renderContent = useCallback((): ReactElement => {
    if (loading) {
      return <Loader />
    }

    if (downloadTasks.length === 0) {
      return (
        <Flex fluid>
          <EmptyState description={t('emptyState.description')} title={t('emptyState.title')} />
        </Flex>
      )
    }

    return (
      <div>
        {downloadTasks.map((task, index) => (
          <Fragment key={task.id}>
            {index !== 0 && <div className={styles.Divider} />}

            <DownloadTask
              task={task}
              onCancel={() =>
                cancelDownloadTask({
                  variables: {
                    id: task.id,
                  },
                })
              }
              onRetry={() => retryDownloadTask({ variables: { id: task.id } })}
            />
          </Fragment>
        ))}
      </div>
    )
  }, [cancelDownloadTask, downloadTasks, loading, retryDownloadTask, t])

  return (
    <Modal isVisible className={styles.DownloadTasksModal} onClose={handleClose}>
      <ModalHeader>
        <ModalTitle>{t('title')}</ModalTitle>
      </ModalHeader>
      <ModalContent className="flex_1">{renderContent()}</ModalContent>
    </Modal>
  )
}
