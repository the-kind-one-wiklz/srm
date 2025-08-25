import {
  DataTable,
  type DataTableChangeSortOrderHandlerType,
  type DataTablePropsType,
  type DataTableRenderTotalCountHandlerType,
  DataTableSortOrder,
  type DataTableSortingType,
  EmptyState,
  Flex,
} from '@ecom-web/react-backoffice-ui'
import {
  type ForwardRefRenderFunction,
  type ReactElement,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
} from 'react'
import { useLocalStorage } from 'react-use'

import { SrmOperationCode, SrmPriceListSource, type SrmSortByPriceListsInput } from 'src/__generated__/globalTypes'
import { type PriceListFragment, useGetPriceListsPaginationQuery } from 'src/entities/PriceList'
import { useExportPriceLists } from 'src/features/priceList/exportPriceLists'
import { type HandleImportType, ImportPriceListButton } from 'src/features/priceList/importPriceList'
import type { GeneratePriceListLinkType } from 'src/features/priceList/аctivatePriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useColumnsState } from 'src/shared/lib/useColumnsState'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { useSelectablePaginationDataTableState } from 'src/shared/lib/useSelectablePaginationDataTableState'
import { MultipleExportButton } from 'src/shared/ui/MultipleExportButton'
import { SelectablePaginationDataTable } from 'src/shared/ui/SelectablePaginationDataTable'

import { I18N_ROOT_KEY, PRICE_LIST_TABLE_COLUMNS_STATE, PRICE_LIST_TABLE_SORTING_STATE } from '../../config/consts'
import type { PriceListsTableFilterType } from '../../config/types'
import { useDataTableColumns } from '../../model/useDataTableColumns/useDataTableColumns'

import styles from './PriceListsTable.scss'

export interface PriceListsTableHandleType {
  refetch(): void
}

export type RowClickHandlerType = (data: PriceListFragment) => void

interface PriceListsTablePropsType {
  contractId: string
  contractEndDate?: string | null
  selectedItemId?: string
  filters?: PriceListsTableFilterType
  isManualPriceListsImportForbidden?: boolean
  isUploadAvailable?: boolean
  generatePriceListLink: GeneratePriceListLinkType
  onRowClick?: RowClickHandlerType
  onImportSuccess?: HandleImportType
}

const PriceListsTableComponent: ForwardRefRenderFunction<PriceListsTableHandleType, PriceListsTablePropsType> = (
  {
    contractId,
    contractEndDate,
    selectedItemId,
    filters,
    isManualPriceListsImportForbidden,
    isUploadAvailable,
    generatePriceListLink,
    onRowClick,
    onImportSuccess,
  },
  forwardedRef,
) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const hasViewPricesPermission = usePermission({
    operation: SrmOperationCode.VIEW_PRICES,
  })

  const [sorting, setSorting] = useLocalStorage<DataTableSortingType<SrmSortByPriceListsInput>>(
    PRICE_LIST_TABLE_SORTING_STATE,
    { createdAt: DataTableSortOrder.DESC },
  )

  const filterSet = useMemo(() => {
    const { isMpsh, ...otherFilters } = filters ?? {}

    return {
      ...otherFilters,
      priceListSources: isMpsh ? [SrmPriceListSource.MPSH] : undefined,
      contractId,
    }
  }, [contractId, filters])

  const { data, loading, isFetchingNextPage, hasNextPage, refetch, fetchMore, totalCount } =
    useGetPriceListsPaginationQuery({
      variables: {
        filterSet,
        sortBy: sorting as SrmSortByPriceListsInput,
      },
    })

  const { selected, onSelect, reset: resetSelection } = useSelectablePaginationDataTableState<PriceListFragment>()
  const isRowsSelected = Boolean(selected.data.length)

  const { exportPriceLists } = useExportPriceLists({
    onSuccess: resetSelection,
  })

  useImperativeHandle(
    forwardedRef,
    () => ({
      refetch() {
        void refetch()
      },
    }),
    [refetch],
  )

  useEffect(() => {
    resetSelection()
  }, [filters, sorting, resetSelection])

  const handleImportSuccess = useCallback<HandleImportType>(
    (priceList) => {
      onImportSuccess?.(priceList)
    },
    [onImportSuccess],
  )

  const handleExport = useCallback(
    (priceListIds?: string[]) => {
      exportPriceLists({
        ...filterSet,
        ids: priceListIds,
      })
    },
    [exportPriceLists, filterSet],
  )

  const { columns: defaultColumns, isLoading: isTableLoading } = useDataTableColumns({
    contractId,
    generatePriceListLink,
    refetch,
  })
  const { columns, setColumns } = useColumnsState(PRICE_LIST_TABLE_COLUMNS_STATE, defaultColumns)

  const isFiltersApplied = useMemo(() => (filters ? Object.values(filters).some(Boolean) : false), [filters])

  const isRowSelectedProvider = useCallback((item: PriceListFragment) => item.id === selectedItemId, [selectedItemId])

  const handleChangeSortOrder: DataTableChangeSortOrderHandlerType = useCallback(
    (name, order) => setSorting({ [name]: order }),
    [setSorting],
  )

  const onHasMoreData = useCallback(() => hasNextPage, [hasNextPage])

  const renderTotalCount = useCallback<DataTableRenderTotalCountHandlerType>(
    (totalCount) => {
      return t('totalCount', { count: totalCount })
    },
    [t],
  )

  const renderNoResults = useCallback(() => {
    if (isFiltersApplied) {
      return <EmptyState title={t('notFound')} />
    }

    return (
      <EmptyState
        button={
          isUploadAvailable ? (
            <ImportPriceListButton
              color="primary"
              contractEndDate={contractEndDate}
              contractId={contractId}
              disabled={isManualPriceListsImportForbidden}
              disabledTooltip={t('manualImportDisabledTooltip')}
              size="medium"
              onImport={handleImportSuccess}
            />
          ) : undefined
        }
        title={t('emptyTitle')}
      />
    )
  }, [
    isFiltersApplied,
    isUploadAvailable,
    contractEndDate,
    contractId,
    isManualPriceListsImportForbidden,
    handleImportSuccess,
    t,
  ])

  const renderTable = (): ReactElement => {
    const dataTableProps: DataTablePropsType<PriceListFragment> = {
      columns,
      data,
      hasMoreDataStatusProvider: onHasMoreData,
      initialColumns: defaultColumns,
      isLoading: loading || isFetchingNextPage || isTableLoading,
      isRowSelectedProvider,
      renderNoResults,
      renderTotalCount,
      setColumns,
      sorting,
      totalCount,
      onChangeSortOrder: handleChangeSortOrder,
      onLoadMoreData: fetchMore,
      onRowClick: isRowsSelected ? undefined : onRowClick,
      isLastColumnFixed: true,
      verticalAlign: 'top',
    }

    if (!hasViewPricesPermission) {
      return <DataTable<PriceListFragment> {...dataTableProps} />
    }

    return (
      <SelectablePaginationDataTable<PriceListFragment>
        selected={selected}
        totalCount={totalCount}
        withFooter={isRowsSelected}
        onSelect={onSelect}
        {...dataTableProps}
      >
        <MultipleExportButton selected={selected} totalCount={totalCount} onClick={handleExport} />
      </SelectablePaginationDataTable>
    )
  }

  return (
    <Flex className={styles.PriceListsTable} flexDirection="column">
      {renderTable()}
    </Flex>
  )
}

export const PriceListsTable = forwardRef(PriceListsTableComponent)
