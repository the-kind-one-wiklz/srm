import type {
  DataTableChangeSortOrderHandlerType,
  DataTableOnRowClickHandlerType,
  DataTableRenderTotalCountHandlerType,
} from '@ecom-web/react-backoffice-ui'
import { type FC, type ReactElement, useCallback, useEffect } from 'react'

import { SrmOperationCode, type SrmSortByContractsInput } from 'src/__generated__/globalTypes'
import {
  type GetContractsFragment,
  type GetContractsQueryVariables,
  useGetContractsPaginationQuery,
} from 'src/entities/Contract'
import { useExportContracts } from 'src/features/contract/exportContracts'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { useSelectablePaginationDataTableState } from 'src/shared/lib/useSelectablePaginationDataTableState'
import { MultipleExportButton } from 'src/shared/ui/MultipleExportButton'
import { SelectablePaginationDataTable } from 'src/shared/ui/SelectablePaginationDataTable'

import { I18N_ROOT_KEY } from '../config/consts'
import { type ContractsTableSortingType, useContractsTableSorting } from '../lib/useContractsTableSorting'
import { useDataTableColumns } from '../model/useDataTableColumns'

export type ContractClickHandlerType = (contractId: string) => void

type ContractsTableChangeSortOrderHandlerType = DataTableChangeSortOrderHandlerType<ContractsTableSortingType>

interface ContractsTablePropsType {
  filter: GetContractsQueryVariables['filterSet']
  isActiveContracts: boolean
  onContractClick?: ContractClickHandlerType
  renderNoResults?: () => ReactElement
}

export const ContractsTable: FC<ContractsTablePropsType> = ({
  filter,
  isActiveContracts,
  onContractClick,
  renderNoResults,
}) => {
  const { I18n } = useI18nProvider(I18N_ROOT_KEY)
  const [sorting, setSorting] = useContractsTableSorting()
  const hasViewPersonalDataPermission = usePermission({ operation: SrmOperationCode.VIEW_PERSONAL_DATA })
  const hasWarningsPermission = usePermission({ operation: SrmOperationCode.PRICE_LIST_MANAGEMENT })
  const { exportContracts, isLoading: isExportLoading } = useExportContracts({
    withContacts: hasViewPersonalDataPermission,
  })

  const { data, loading, isFetchingNextPage, hasNextPage, fetchMore, totalCount } = useGetContractsPaginationQuery({
    variables: {
      filterSet: filter,
      sortBy: sorting as SrmSortByContractsInput,
    },
  })

  const { selected, onSelect, reset: resetSelection } = useSelectablePaginationDataTableState<GetContractsFragment>()

  const isRowsSelected = Boolean(selected.data.length)

  const handleExport = useCallback(
    async (contractIds?: string[]) => {
      await exportContracts({ ...filter, ids: contractIds })

      resetSelection()
    },
    [exportContracts, filter, resetSelection],
  )

  useEffect(() => {
    resetSelection()
  }, [filter, sorting, resetSelection])

  const columns = useDataTableColumns({ isWarningsVisible: isActiveContracts && hasWarningsPermission })

  const renderTotalCount = useCallback<DataTableRenderTotalCountHandlerType>(
    (totalCount) => <I18n path="rowsCount" values={{ count: totalCount }} />,
    [I18n],
  )

  const handleRowClick = useCallback<DataTableOnRowClickHandlerType<GetContractsFragment>>(
    ({ id }) => onContractClick?.(id),
    [onContractClick],
  )

  const handleChangeSortOrder: ContractsTableChangeSortOrderHandlerType = useCallback(
    (name, order) => setSorting({ [name]: order }),
    [setSorting],
  )

  const onHasMoreData = useCallback(() => hasNextPage, [hasNextPage])

  return (
    <SelectablePaginationDataTable<GetContractsFragment, ContractsTableSortingType>
      columns={columns}
      data={data}
      hasMoreDataStatusProvider={onHasMoreData}
      isLoading={loading || isFetchingNextPage}
      renderNoResults={renderNoResults}
      renderTotalCount={renderTotalCount}
      selected={selected}
      sorting={sorting}
      totalCount={totalCount}
      withFooter={isRowsSelected}
      onChangeSortOrder={handleChangeSortOrder}
      onLoadMoreData={fetchMore}
      onRowClick={isRowsSelected ? undefined : handleRowClick}
      onSelect={onSelect}
    >
      <MultipleExportButton
        loading={isExportLoading}
        selected={selected}
        totalCount={totalCount}
        onClick={handleExport}
      />
    </SelectablePaginationDataTable>
  )
}
