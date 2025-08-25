import { useCallback, useState } from 'react'

import type { SrmContractsFilterSetInput } from 'src/__generated__/globalTypes'
import { useDownloadTasksContext } from 'src/entities/DownloadTask'

import { useExportContractsWithoutContactsMutation } from '../api/exportContractWithoutContacts/__generated__/exportContractsWithoutContacts'
import { useExportContractsMutation } from '../api/exportContracts/__generated__/exportContracts'

type ExportContractsHandlerType = (filterSet: SrmContractsFilterSetInput) => Promise<void>

type useExportContractsType = (params: { withContacts: boolean }) => {
  exportContracts: ExportContractsHandlerType
  isLoading: boolean
}

export const useExportContracts: useExportContractsType = ({ withContacts }) => {
  const { onAddDownloadTask, onError } = useDownloadTasksContext()
  const [startExport] = useExportContractsMutation({
    onCompleted: (data) => {
      onAddDownloadTask(data.srmGenerateContracts.id)
    },
  })
  const [startExportWithoutContacts] = useExportContractsWithoutContactsMutation({
    onCompleted: (data) => {
      onAddDownloadTask(data.srmGenerateContractsWithoutContacts.id)
    },
  })
  const [isLoading, setIsLoading] = useState(false)

  const exportContracts: ExportContractsHandlerType = useCallback(
    async (filterSet) => {
      const exportContractsRequest = async () => {
        try {
          const request = withContacts ? startExport : startExportWithoutContacts

          await request({
            variables: {
              filterSet,
            },
          })
        } catch {
          onError({
            onRetry: exportContractsRequest,
          })
        }
      }

      setIsLoading(true)
      await exportContractsRequest()
      setIsLoading(false)
    },
    [onError, startExport, startExportWithoutContacts, withContacts],
  )

  return {
    exportContracts,
    isLoading,
  }
}
