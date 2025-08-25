import { Filter, type FilterItemsType } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'

import { SrmOperationCode } from 'src/__generated__/globalTypes'
import {
  AuthorSelectFilter,
  WarningsSelectFilter,
  usePriceListStatusOptions,
  usePriceListTypeOptions,
} from 'src/entities/PriceList'
import { getNotEmptyArrayOrUndefined } from 'src/shared/lib/getNotEmptyArrayOrUndefined'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { useDeliverySchemaOptions } from 'src/shared/model/useDeliverySchemaOptions'
import { ProductCategoriesSelectFilter } from 'src/shared/ui/ProductCategoriesSelectFilter'
import { ProductsSelectFilter } from 'src/shared/ui/ProductsSelectFilter'
import { SelectCitiesFilter } from 'src/shared/ui/SelectCitiesFilter'
import type { PriceListsTableFilterType } from 'src/widgets/PriceListsTable'

import { I18N_ROOT_KEY } from '../../config/consts'
import { MpshSourceFilter } from '../MpshSourceFilter'

import styles from './PriceListsFilter.scss'

export type PriceListsFilterOnChangeHandlerType = (filtersData: PriceListsTableFilterType) => void

interface PriceListsFilterPropsType {
  filters: PriceListsTableFilterType
  onChange: PriceListsFilterOnChangeHandlerType
}

export const PriceListsFilter: FC<PriceListsFilterPropsType> = ({ filters, onChange }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.PriceListFilters`)
  const statusOptions = usePriceListStatusOptions()
  const typeOptions = usePriceListTypeOptions({ withPromo: true })
  const deliverySchemaOption = useDeliverySchemaOptions()
  const hasViewPricesPermission = usePermission({
    operation: SrmOperationCode.VIEW_PRICES,
  })
  const hasPriceListManagementPermission = usePermission({
    operation: SrmOperationCode.PRICE_LIST_MANAGEMENT,
  })

  const handleChange = useCallback(
    (filters: PriceListsTableFilterType) =>
      onChange({
        ...filters,
        deliverySchemaCodes: getNotEmptyArrayOrUndefined(filters.deliverySchemaCodes),
        priceListStatuses: getNotEmptyArrayOrUndefined(filters.priceListStatuses),
        cities: getNotEmptyArrayOrUndefined(filters.cities),
        priceListTypes: getNotEmptyArrayOrUndefined(filters.priceListTypes),
        productCategories: getNotEmptyArrayOrUndefined(filters.productCategories),
        productIds: getNotEmptyArrayOrUndefined(filters.productIds),
        authors: getNotEmptyArrayOrUndefined(filters.authors),
        warningCodes: getNotEmptyArrayOrUndefined(filters.warningCodes),

        searchQuery: filters.searchQuery || undefined,

        isMpsh: filters.isMpsh || undefined,
      }),
    [onChange],
  )

  const filterConfig = useMemo<FilterItemsType<PriceListsTableFilterType>>(
    () => [
      [
        {
          type: 'search',
          name: 'searchQuery',
          placeholder: t('search'),
          className: styles.Search,
        },
        ...(hasViewPricesPermission
          ? [
              {
                type: 'custom',
                name: 'productIds',
                component: ProductsSelectFilter,
                className: styles.Filter,
              } as const,
            ]
          : []),
        {
          type: 'multiselect',
          name: 'priceListTypes',
          options: typeOptions,
          placeholder: t('type'),
          className: styles.Filter,
        },
        {
          type: 'custom',
          name: 'productCategories',
          component: ProductCategoriesSelectFilter,
          className: styles.Filter,
        },
        {
          type: 'multiselect',
          name: 'deliverySchemaCodes',
          options: deliverySchemaOption,
          placeholder: t('deliverySchema'),
          className: styles.Filter,
        },
        {
          type: 'custom',
          name: 'cities',
          component: SelectCitiesFilter,
          className: styles.Filter,
        },
        {
          type: 'multiselect',
          name: 'priceListStatuses',
          options: statusOptions,
          placeholder: t('status'),
          optionsWrapperMinWidth: 240,
          className: styles.Filter,
        },
        {
          type: 'custom',
          name: 'authors',
          component: AuthorSelectFilter,
          className: styles.Filter,
        },
        ...(hasPriceListManagementPermission
          ? [
              {
                type: 'custom',
                name: 'warningCodes',
                component: WarningsSelectFilter,
                className: styles.Filter,
              } as const,
            ]
          : []),
        {
          type: 'custom',
          name: 'isMpsh',
          component: MpshSourceFilter,
        },
      ],
    ],
    [t, hasViewPricesPermission, typeOptions, deliverySchemaOption, statusOptions, hasPriceListManagementPermission],
  )

  return (
    <div className="filter">
      <Filter<PriceListsTableFilterType>
        data={filters}
        items={filterConfig}
        rowClassName={styles.Row}
        onChange={handleChange}
      />
    </div>
  )
}
