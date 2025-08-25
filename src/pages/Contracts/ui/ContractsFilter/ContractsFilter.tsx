import { Filter, type FilterItemsType } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'

import { SuppliersSelectFilter } from 'src/entities/Supplier'
import { getNotEmptyArrayOrUndefined } from 'src/shared/lib/getNotEmptyArrayOrUndefined'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ProductCategoriesSelectFilter } from 'src/shared/ui/ProductCategoriesSelectFilter'
import { SelectCitiesFilter } from 'src/shared/ui/SelectCitiesFilter'

import { I18N_ROOT_KEY } from '../../config/consts'
import type { FilterType } from '../../config/types'

import styles from './ContractsFilter.scss'

export type ContractsFilterOnChangeHandlerType = (filterData: FilterType) => void

interface ContractsFilterPropsType {
  filter: FilterType
  onChange: ContractsFilterOnChangeHandlerType
}

export const ContractsFilter: FC<ContractsFilterPropsType> = ({ filter, onChange }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.ContractsFilter`)

  const handleChange = useCallback(
    (filter: FilterType) =>
      onChange({
        ...filter,
        searchQuery: filter.searchQuery || undefined,
        productCategoryIds: getNotEmptyArrayOrUndefined(filter.productCategoryIds),
      }),
    [onChange],
  )

  const filterConfig = useMemo<FilterItemsType<FilterType>>(
    () => [
      [
        {
          type: 'search',
          name: 'searchQuery',
          placeholder: t('search'),
          className: styles.Search,
        },
        {
          type: 'custom',
          name: 'supplierIds',
          component: SuppliersSelectFilter,
          className: styles.Filter,
        },
        {
          type: 'custom',
          name: 'cityIds',
          component: SelectCitiesFilter,
          className: styles.Filter,
        },
        {
          type: 'custom',
          name: 'productCategoryIds',
          component: ProductCategoriesSelectFilter,
          className: styles.Filter,
        },
      ],
    ],
    [t],
  )

  return (
    <div className="filter">
      <Filter data={filter} items={filterConfig} onChange={handleChange} />
    </div>
  )
}
