import {
  DEFAULT_SELECTION_STATE,
  DataTable,
  type DataTablePropsType,
  EmptyState,
  SelectableDataTable,
  type SelectableDataTableRenderSelectedCountType,
  UiForm,
  toast,
  useSelectableDataTableState,
} from '@ecom-web/react-backoffice-ui'
import _isEqual from 'lodash/isEqual'
import { type FC, useCallback, useMemo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useUpdateEffect } from 'react-use'

import { SrmPriceListType } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import {
  type GetPriceListPositionsQueryVariables,
  type PriceListPositionFragment,
  useGetPriceListPositionsPaginationQuery,
  useUpdatePriceListPositionMutation,
} from 'src/entities/PriceListPosition'
import {
  type HandleRemoveSuccessType,
  RemovePriceListPositionsButton,
} from 'src/features/priceListPosition/removePriceListPositions'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useColumnsState } from 'src/shared/lib/useColumnsState'

import { I18N_ROOT_KEY, PRICE_LIST_POSITIONS_TABLE_COLUMNS_STATE } from '../../config/consts'
import { useDataTableColumns } from '../../model/useDataTableColumns'

import styles from './PriceListPositionsTable.scss'

type FilterType = Omit<GetPriceListPositionsQueryVariables, 'priceListId'>

interface PriceListPositionsTablePropsType {
  filter: FilterType
  priceListId: string
  priceListType: SrmPriceListType
  priceListsGeo: PriceListFragment['priceListsGeo']
  canEdit: boolean
  canRemove: boolean
  isMpsh: boolean
  hasPriceListManagementPermission: boolean
  onPlStatusChanged(): void
}

export const PriceListPositionsTable: FC<PriceListPositionsTablePropsType> = ({
  filter,
  priceListId,
  priceListType,
  priceListsGeo,
  canEdit,
  canRemove,
  isMpsh,
  hasPriceListManagementPermission,
  onPlStatusChanged,
}) => {
  const { t, I18n } = useI18nProvider(I18N_ROOT_KEY)

  const formMethods = useForm<PriceListPositionFragment>()
  const {
    handleSubmit,
    reset,
    setError,
    formState: { defaultValues },
  } = formMethods

  const [selected, setSelected] = useSelectableDataTableState<PriceListPositionFragment>()

  const isRowsSelected = useMemo(() => Boolean(selected.data.length), [selected])

  const isPromoImport = priceListType === SrmPriceListType.PROMO_IMPORT
  const isPromo = priceListType === SrmPriceListType.PROMO

  const { data, loading, isFetchingNextPage, hasNextPage, fetchMore, refetch, totalCount } =
    useGetPriceListPositionsPaginationQuery({
      variables: {
        priceListId,
        ...filter,
      },
    })

  const [updatePriceListPositions, { loading: isUpdateLoading }] = useUpdatePriceListPositionMutation()

  const defaultColumns = useDataTableColumns({
    canEdit,
    isPromo,
    isPromoImport,
    isMpsh,
    isWarningsVisible: hasPriceListManagementPermission,
    priceListsGeo,
  })
  const { columns, setColumns } = useColumnsState(PRICE_LIST_POSITIONS_TABLE_COLUMNS_STATE, defaultColumns)

  const priceListPositionIds = useMemo(
    () => selected.data.flatMap(({ prices }) => prices.map(({ priceListPositionId }) => priceListPositionId)),
    [selected],
  )

  const onHasMoreData = useCallback(() => hasNextPage, [hasNextPage])

  const resetTableState = useCallback(() => {
    reset({})
    setSelected(DEFAULT_SELECTION_STATE)
  }, [reset, setSelected])

  useUpdateEffect(() => {
    resetTableState()
  }, [priceListId])

  const handleRemoveSuccess = useCallback<HandleRemoveSuccessType>(
    ({ isPlStatusChanged }) => {
      resetTableState()
      void refetch()
      reset({})

      if (isPlStatusChanged) {
        toast.success(<I18n path="cancelPriceListSuccess" />)
        onPlStatusChanged()
      }
    },
    [resetTableState, refetch, reset, I18n, onPlStatusChanged],
  )

  const confirmChanges = useCallback(
    async (values: PriceListPositionFragment) => {
      const { prices } = values

      if (!prices[0]) {
        return
      }
      if (prices.some(({ price }) => !price || price <= 0)) {
        setError('prices', { message: t('errors.minPrice') }, { shouldFocus: true })
        return
      }
      if (_isEqual(prices, defaultValues?.prices)) {
        reset({})
        return
      }
      try {
        const { data } = await updatePriceListPositions({
          variables: {
            id: prices[0].priceListPositionId,
            purchasePrice: prices[0].price,
          },
        })
        if (data?.srmUpdatePriceListPosition) {
          toast.success(<I18n path="updateSuccess" />)
          void refetch()
          resetTableState()
        } else {
          throw new Error('The srmUpdatePriceListPosition value is missing')
        }
      } catch (e) {
        toast.error(<I18n path="updateError" />)
        throw e
      }
    },
    [t, I18n, setError, refetch, updatePriceListPositions, resetTableState, defaultValues, reset],
  )

  const renderSelectedCount = useCallback<SelectableDataTableRenderSelectedCountType>(
    ({ count }) => <I18n path="selectedCount" values={{ count }} />,
    [I18n],
  )
  const selectionDisableProvider = useCallback(
    (data: PriceListPositionFragment) => {
      return data.prices.every((priceItem) => priceItem.deletedAt) || !canRemove
    },
    [canRemove],
  )

  const renderNoResults = useCallback(() => <EmptyState title={t('notFound')} />, [t])

  const tableProps = useMemo<DataTablePropsType<PriceListPositionFragment>>(
    () => ({
      data,
      totalCountI18nMessage: `${I18N_ROOT_KEY}.PositionsTableRows`,
      totalCount,
      columns,
      setColumns,
      isLoading: loading || isFetchingNextPage || isUpdateLoading,
      onLoadMoreData: fetchMore,
      hasMoreDataStatusProvider: onHasMoreData,
      rowClassNameProvider: ({ prices }) =>
        prices.every((priceItem) => priceItem.deletedAt) ? styles.DeletedRow : undefined,
      toolbarClassName: styles.TableToolbar,
      renderNoResults,
    }),
    [
      data,
      totalCount,
      columns,
      setColumns,
      loading,
      isFetchingNextPage,
      isUpdateLoading,
      fetchMore,
      onHasMoreData,
      renderNoResults,
    ],
  )

  if (!hasPriceListManagementPermission || isPromoImport || isMpsh) {
    return (
      <FormProvider {...formMethods}>
        <DataTable<PriceListPositionFragment> {...tableProps} />
      </FormProvider>
    )
  }

  return (
    <FormProvider {...formMethods}>
      <UiForm onSubmit={handleSubmit(confirmChanges)}>
        <SelectableDataTable<PriceListPositionFragment>
          isRowSelectionDisableProvider={selectionDisableProvider}
          renderSelectedCount={renderSelectedCount}
          selected={selected}
          withFooter={isRowsSelected}
          onSelect={setSelected}
          {...tableProps}
        >
          <RemovePriceListPositionsButton
            priceListPositionIds={priceListPositionIds}
            onRemoveSuccess={handleRemoveSuccess}
          />
        </SelectableDataTable>
      </UiForm>
    </FormProvider>
  )
}
