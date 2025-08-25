import { useCallback } from 'react'

import type { DownloadTaskFragment } from 'src/entities/DownloadTask'

import { useExportCompactPriceListsMutation } from '../api/exportCompactPriceLists/__generated__/exportCompactPriceLists'
import { useExportPriceListPositionChangesMutation } from '../api/exportPriceListsPositionChanges/__generated__/exportPriceListPositionChanges'
import type { FiltersType } from '../config/types'

type ExportPriceListsHandlerType = (
  filters: FiltersType,
  isCompactExport: boolean,
) => Promise<DownloadTaskFragment | undefined>

type UseExportPriceListsRequestType = () => {
  exportPriceLists: ExportPriceListsHandlerType
  isLoading: boolean
}

export const useExportPriceListsRequest: UseExportPriceListsRequestType = () => {
  const [startPositionChangesExport, { loading: isPositionChangesExportLoading }] =
    useExportPriceListPositionChangesMutation()
  const [startCompactExport, { loading: isCompactExportLoading }] = useExportCompactPriceListsMutation()

  const exportCompactPriceLists = useCallback(
    async (filters: FiltersType) => {
      const { data } = await startCompactExport({ variables: { filterSet: filters } })

      return data?.srmGenerateCompactPriceLists
    },
    [startCompactExport],
  )

  const exportPriceListPositionChanges = useCallback(
    async (filters: FiltersType) => {
      const { data } = await startPositionChangesExport({ variables: { filterSet: filters } })

      return data?.srmGeneratePriceListPositionChanges
    },
    [startPositionChangesExport],
  )

  const exportPriceLists: ExportPriceListsHandlerType = useCallback(
    async (filters, isCompactExport) => {
      const task = await (isCompactExport ? exportCompactPriceLists(filters) : exportPriceListPositionChanges(filters))

      return task
    },
    [exportCompactPriceLists, exportPriceListPositionChanges],
  )

  return {
    exportPriceLists,
    isLoading: isPositionChangesExportLoading || isCompactExportLoading,
  }
}
