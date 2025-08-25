import { useModal } from '@ecom-web/react-backoffice-ui'
import { useCallback } from 'react'

import { useDownloadTasksContext } from 'src/entities/DownloadTask'

import type { FiltersType } from '../config/types'
import { ExportModal } from '../ui/ExportModal/ExportModal'

type ExportPriceListsHandlerType = (filters: FiltersType) => void

type UseExportPriceListsType = (params?: { onSuccess?(): void }) => {
  exportPriceLists: ExportPriceListsHandlerType
}

export const useExportPriceLists: UseExportPriceListsType = (params) => {
  const { onSuccess } = params ?? {}
  const openExportModal = useModal(ExportModal)
  const { onAddDownloadTask, onError } = useDownloadTasksContext()

  const exportPriceLists: ExportPriceListsHandlerType = useCallback(
    (filters) => {
      openExportModal({
        filters,
        onSuccess: (downloadTask) => {
          onAddDownloadTask(downloadTask.id)
          onSuccess?.()
        },
        onError,
      })
    },
    [onAddDownloadTask, onError, onSuccess, openExportModal],
  )

  return {
    exportPriceLists,
  }
}
