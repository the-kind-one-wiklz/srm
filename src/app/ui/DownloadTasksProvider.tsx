import { type FC, type PropsWithChildren, useCallback } from 'react'

import { DownloadTasksContextProvider } from 'src/entities/DownloadTask'
import { useRetryDownloadTaskMutation } from 'src/features/downloadTask/retryDownloadTask'
import { DownloadTasksModal } from 'src/widgets/DownloadTasksModal'

export const DownloadTasksProvider: FC<PropsWithChildren> = ({ children }) => {
  const [retryDownloadTask] = useRetryDownloadTaskMutation()

  const onRetryRequest = useCallback(
    async (id: string) => {
      await retryDownloadTask({
        variables: {
          id,
        },
      })
    },
    [retryDownloadTask],
  )

  const renderModal = useCallback((props: { onClose(): void }) => <DownloadTasksModal {...props} />, [])

  return (
    <DownloadTasksContextProvider renderModal={renderModal} onRetryRequest={onRetryRequest}>
      {children}
    </DownloadTasksContextProvider>
  )
}
