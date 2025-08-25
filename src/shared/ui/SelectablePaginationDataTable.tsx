import {
  Button,
  GappedFlex,
  SelectableDataTable,
  type SelectableDataTablePropsType,
  type SelectableDataTableRenderSelectedCountType,
  Text,
} from '@ecom-web/react-backoffice-ui'
import { type ReactElement, useCallback, useMemo } from 'react'

import type { SelectablePaginationDataTableSelectionType } from '../config/tableTypes'
import { useI18nProvider } from '../lib/i18n'

export interface SelectablePaginationDataTablePropsType<TData, TSortBy = undefined>
  extends Omit<
    SelectableDataTablePropsType<TData, TSortBy>,
    'renderSelectedCount' | 'selected' | 'onSelect' | 'totalCount' | 'isRowSelectionDisableProvider'
  > {
  totalCount: number
  selected: SelectablePaginationDataTableSelectionType<TData>
  onSelect(selectState: SelectablePaginationDataTableSelectionType<TData>): void
}

export const SelectablePaginationDataTable = <TData extends object, TSortBy = undefined>({
  data,
  selected,
  onSelect,
  totalCount,
  ...props
}: SelectablePaginationDataTablePropsType<TData, TSortBy>): ReactElement<
  SelectablePaginationDataTablePropsType<TData, TSortBy>
> => {
  const { t } = useI18nProvider('shared.ui.SelectablePaginationDataTable')

  const handleSelect: SelectableDataTablePropsType<TData>['onSelect'] = useCallback(
    ({ all, data, ...rest }) => {
      onSelect({
        isAllChecked: all || data.length === totalCount,
        isAllSelected: (all && selected.isAllSelected) || data.length === totalCount,
        data,
        ...rest,
      })
    },
    [onSelect, selected.isAllSelected, totalCount],
  )

  const handleToggleAllSelectedState = useCallback(
    () =>
      onSelect({
        data: selected.isAllSelected ? [] : data,
        isAllChecked: !selected.isAllSelected,
        isAllSelected: !selected.isAllSelected,
        totalCount: selected.isAllSelected ? 0 : selected.totalCount,
      }),
    [onSelect, selected.isAllSelected, selected.totalCount, data],
  )

  const selectedCount = selected.isAllSelected ? totalCount : selected.totalCount

  const renderSelectedCount = useCallback<SelectableDataTableRenderSelectedCountType>(
    () => (
      <GappedFlex alignItems="center" gapSize="small">
        <Text size="p2">{t('selectedCount', { count: selectedCount, totalCount })}</Text>

        <Button color="ghost" size="small" onClick={handleToggleAllSelectedState}>
          {selected.isAllSelected ? t('unselectAll') : t('selectAll')}
        </Button>
      </GappedFlex>
    ),
    [t, selectedCount, totalCount, handleToggleAllSelectedState, selected.isAllSelected],
  )

  const selectedState = useMemo(
    () => ({ all: selected.isAllChecked, data: selected.data, totalCount: selected.totalCount }),
    [selected.data, selected.isAllChecked, selected.totalCount],
  )

  return (
    <SelectableDataTable
      data={data}
      renderSelectedCount={renderSelectedCount}
      selected={selectedState}
      totalCount={totalCount}
      onSelect={handleSelect}
      {...props}
    />
  )
}
