import { Filter, type FilterItemsType } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'

import type { GetSuppliersQueryVariables } from 'src/entities/Supplier'
import { getNotEmptyArrayOrUndefined } from 'src/shared/lib/getNotEmptyArrayOrUndefined'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ProductCategoriesSelectFilter } from 'src/shared/ui/ProductCategoriesSelectFilter'

import { I18N_ROOT_KEY } from '../../config/consts'
import { CategoryManagerSelectFilter } from '../CategoryManagerSelectFilter'
import { SuppliersSelectFilter } from '../SuppliersSelectFilter'

import styles from './SuppliersFilter.scss'

export type FilterValueType = GetSuppliersQueryVariables['filterSet']

export type SuppliersFilterOnChangeHandlerType = (value: FilterValueType) => void

interface SuppliersFilterPropsType {
  value: FilterValueType
  onChange: SuppliersFilterOnChangeHandlerType
}

export const SuppliersFilter: FC<SuppliersFilterPropsType> = ({ value, onChange }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.SuppliersFilter`)

  const handleChange = useCallback(
    ({ ids, categoryManagerIds, productCategoryIds, ...other }: FilterValueType) => {
      onChange({
        ...other,
        categoryManagerIds: getNotEmptyArrayOrUndefined(categoryManagerIds),
        productCategoryIds: getNotEmptyArrayOrUndefined(productCategoryIds),
        ids: getNotEmptyArrayOrUndefined(ids),
      })
    },
    [onChange],
  )

  const filterConfig = useMemo<FilterItemsType<FilterValueType>>(
    () => [
      [
        {
          type: 'search',
          name: 'searchQuery',
          placeholder: t('searchPlaceholder'),
          className: styles.SearchFilter,
        },
        {
          type: 'custom',
          name: 'ids',
          component: SuppliersSelectFilter,
          className: styles.Filter,
        },
        {
          type: 'custom',
          name: 'categoryManagerIds',
          component: CategoryManagerSelectFilter,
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

  return <Filter data={value} items={filterConfig} onChange={handleChange} />
}
