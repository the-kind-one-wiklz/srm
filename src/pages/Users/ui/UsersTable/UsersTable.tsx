import {
  DataTable,
  type DataTableChangeSortOrderHandlerType,
  type DataTableOnRowClickHandlerType,
  type DataTableSortingType,
  EmptyState,
} from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'
import { useLocalStorage } from 'react-use'

import type { SrmSortByExtendedUsersInput } from 'src/__generated__/globalTypes'
import { type ExtendedUserFragment, useGetExtendedUsersPaginationQuery } from 'src/entities/User'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useColumnsState } from 'src/shared/lib/useColumnsState'

import { I18N_ROOT_KEY, USERS_TABLE_COLUMNS_STATE, USERS_TABLE_SORTING_STATE } from '../../config/consts'
import type { FilterType } from '../../config/types'
import { useDataTableColumns } from '../../model/useDataTableColumns/useDataTableColumns'

export type UsersTableOnUserClickHandlerType = (id: string) => void

interface UsersTablePropsType {
  activeId?: string
  filter: FilterType
  onUserClick?: UsersTableOnUserClickHandlerType
}

export const UsersTable: FC<UsersTablePropsType> = ({ activeId, filter, onUserClick }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UsersTable`)

  const [sorting, setSorting] = useLocalStorage<DataTableSortingType<SrmSortByExtendedUsersInput>>(
    USERS_TABLE_SORTING_STATE,
    {},
  )

  const handleChangeSortOrder: DataTableChangeSortOrderHandlerType = useCallback(
    (name, order) => setSorting({ [name]: order }),
    [setSorting],
  )

  const { data, totalCount, loading, isFetchingNextPage, hasNextPage, fetchMore } = useGetExtendedUsersPaginationQuery({
    variables: {
      filterSet: filter,
      sortBy: sorting as SrmSortByExtendedUsersInput,
    },
  })
  const defaultColumns = useDataTableColumns()
  const { columns, setColumns } = useColumnsState(USERS_TABLE_COLUMNS_STATE, defaultColumns)

  const isRowSelectedProvider = useCallback(({ id }: ExtendedUserFragment) => id === activeId, [activeId])
  const hasMoreDataStatusProvider = useCallback(() => hasNextPage, [hasNextPage])
  const renderTotalCount = useCallback((totalCount: number) => t('rowsCount', { count: totalCount }), [t])
  const renderNoResults = useCallback(
    () => <EmptyState description={t('emptyState.description')} title={t('emptyState.title')} />,
    [t],
  )

  const handleRowClick = useCallback<DataTableOnRowClickHandlerType<ExtendedUserFragment>>(
    ({ id }) => {
      onUserClick?.(id)
    },
    [onUserClick],
  )

  return (
    <DataTable
      columns={columns}
      data={data}
      hasMoreDataStatusProvider={hasMoreDataStatusProvider}
      initialColumns={defaultColumns}
      isLoading={loading || isFetchingNextPage}
      isRowSelectedProvider={isRowSelectedProvider}
      renderNoResults={renderNoResults}
      renderTotalCount={renderTotalCount}
      setColumns={setColumns}
      sorting={sorting}
      totalCount={totalCount}
      onChangeSortOrder={handleChangeSortOrder}
      onLoadMoreData={fetchMore}
      onRowClick={handleRowClick}
    />
  )
}
