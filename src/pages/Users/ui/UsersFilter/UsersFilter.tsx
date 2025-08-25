import { Filter, type FilterItemsType } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'

import { getNotEmptyArrayOrUndefined } from 'src/shared/lib/getNotEmptyArrayOrUndefined'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'
import type { FilterType } from '../../config/types'
import { ProductCategoriesFilter } from '../ProductCategoriesFilter'
import { RolesFilter } from '../RolesFilter'

import styles from './UsersFilter.scss'

export type UsersFilterOnChangeHandlerType = (value: FilterType) => void

interface UsersFilterPropsType {
  filters: FilterType
  onChange: (filtersData: FilterType) => void
}

export const UsersFilter: FC<UsersFilterPropsType> = ({ filters, onChange }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UsersFilter`)

  const handleChange = useCallback(
    (filters: FilterType) =>
      onChange({
        ...filters,
        roleCodes: getNotEmptyArrayOrUndefined(filters.roleCodes),
        productCategoriesIds: getNotEmptyArrayOrUndefined(filters.productCategoriesIds),
        searchQuery: filters.searchQuery || undefined,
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
          name: 'roleCodes',
          component: RolesFilter,
          className: styles.Filter,
        },
        {
          name: 'productCategoriesIds',
          type: 'custom',
          component: ProductCategoriesFilter,
          className: styles.Filter,
        },
      ],
    ],
    [t],
  )

  return (
    <div className="filter">
      <Filter<FilterType> data={filters} items={filterConfig} onChange={handleChange} />
    </div>
  )
}
