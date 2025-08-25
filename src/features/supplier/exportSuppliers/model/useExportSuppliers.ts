import { useCallback, useState } from 'react'

import type { SrmSuppliersFilterSetInput } from 'src/__generated__/globalTypes'
import { useDownloadTasksContext } from 'src/entities/DownloadTask'

import { useExportSuppliersMutation } from '../api/exportSuppliers/__generated__/exportSuppliers'
import { useExportSuppliersWithoutContactsMutation } from '../api/exportSuppliersWithoutContacts/__generated__/exportSuppliersWithoutContacts'

type ExportSuppliersType = (filterSet: SrmSuppliersFilterSetInput) => Promise<void>

type UseExportSuppliersType = (params: { withContacts: boolean }) => {
  isLoading: boolean
  exportSuppliers: ExportSuppliersType
}

export const useExportSuppliers: UseExportSuppliersType = ({ withContacts }) => {
  const [startExport] = useExportSuppliersMutation({
    onCompleted: (data) => {
      onAddDownloadTask(data.srmGenerateSuppliers.id)
    },
  })
  const [startExportWithoutContacts] = useExportSuppliersWithoutContactsMutation({
    onCompleted: (data) => {
      onAddDownloadTask(data.srmGenerateSuppliersWithoutContacts.id)
    },
  })
  const { onAddDownloadTask, onError } = useDownloadTasksContext()
  const [isLoading, setIsLoading] = useState(false)

  const exportSuppliers: ExportSuppliersType = useCallback(
    async (filterSet) => {
      const exportSuppliersRequest = async () => {
        try {
          const request = withContacts ? startExport : startExportWithoutContacts

          await request({
            variables: {
              filterSet,
            },
          })
        } catch {
          onError({
            onRetry: exportSuppliersRequest,
          })
        }
      }

      setIsLoading(true)
      await exportSuppliersRequest()
      setIsLoading(false)
    },
    [onError, startExport, startExportWithoutContacts, withContacts],
  )

  return {
    isLoading,
    exportSuppliers,
  }
}
