import {
  type DataTableOnRowClickHandlerType,
  type DataTableRenderTotalCountHandlerType,
  EmptyState,
} from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useEffect } from 'react'

import { SrmOperationCode } from 'src/__generated__/globalTypes'
import {
  type GetSuppliersFragment,
  type GetSuppliersQueryVariables,
  useGetSuppliersPaginationQuery,
} from 'src/entities/Supplier'
import { useExportSuppliers } from 'src/features/supplier/exportSuppliers'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { useSelectablePaginationDataTableState } from 'src/shared/lib/useSelectablePaginationDataTableState'
import { MultipleExportButton } from 'src/shared/ui/MultipleExportButton'
import { SelectablePaginationDataTable } from 'src/shared/ui/SelectablePaginationDataTable'

import { I18N_ROOT_KEY } from '../config/consts'
import { useDataTableColumns } from '../model/useDataTableColumns'

export type SuppliersTableOnSupplierClickHandlerType = (id: string) => void

export interface SuppliersTablePropsType {
  activeId?: string
  filter: GetSuppliersQueryVariables['filterSet']
  onSupplierClick?: SuppliersTableOnSupplierClickHandlerType
}

export const SuppliersTable: FC<SuppliersTablePropsType> = ({ activeId, filter, onSupplierClick }) => {
  const { I18n, t } = useI18nProvider(I18N_ROOT_KEY)
  const hasViewPersonalDataPermission = usePermission({ operation: SrmOperationCode.VIEW_PERSONAL_DATA })

  const { data, hasNextPage, fetchMore, loading, isFetchingNextPage, totalCount } = useGetSuppliersPaginationQuery({
    variables: { filterSet: filter },
  })

  const { exportSuppliers, isLoading: isExportLoading } = useExportSuppliers({
    withContacts: hasViewPersonalDataPermission,
  })

  const { selected, onSelect, reset: resetSelection } = useSelectablePaginationDataTableState<GetSuppliersFragment>()
  const isRowsSelected = Boolean(selected.data.length)

  const columns = useDataTableColumns({ activeId })

  const renderTotalCount = useCallback<DataTableRenderTotalCountHandlerType>(
    (totalCount) => <I18n path="rowsCount" values={{ count: totalCount }} />,
    [I18n],
  )
  const renderNoResults = useCallback(() => <EmptyState title={t('notFound')} />, [t])
  const handleHasMoreData = useCallback(() => hasNextPage, [hasNextPage])
  const handleRowSelected = useCallback(({ id }: GetSuppliersFragment) => id === activeId, [activeId])
  const RowClickHandler = useCallback<DataTableOnRowClickHandlerType<GetSuppliersFragment>>(
    ({ id }) => {
      onSupplierClick?.(id)
    },
    [onSupplierClick],
  )
  const handleExport = useCallback(
    async (supplierIds?: string[]) => {
      await exportSuppliers({
        ...filter,
        ...(supplierIds ? { ids: supplierIds } : undefined),
      })
      resetSelection()
    },
    [exportSuppliers, filter, resetSelection],
  )

  useEffect(() => {
    resetSelection()
  }, [filter, resetSelection])

  return (
    <SelectablePaginationDataTable<GetSuppliersFragment>
      columns={columns}
      data={data}
      hasMoreDataStatusProvider={handleHasMoreData}
      isLoading={loading || isFetchingNextPage}
      isRowSelectedProvider={handleRowSelected}
      renderNoResults={renderNoResults}
      renderTotalCount={renderTotalCount}
      selected={selected}
      totalCount={totalCount}
      withFooter={isRowsSelected}
      onLoadMoreData={fetchMore}
      onRowClick={isRowsSelected ? undefined : RowClickHandler}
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
