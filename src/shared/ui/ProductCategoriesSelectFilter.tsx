import { Select, type SelectOnSearchHandlerType, type SelectPropsType } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo, useState } from 'react'

import { useI18nProvider } from '../lib/i18n'
import { useProductCategoriesList } from '../model/useProductCategoriesList'

interface ProductCategoriesSelectFilterPropsType
  extends Pick<SelectPropsType<string>, 'optionsWrapperMinWidth' | 'isOptionsEllipsis'> {
  name: string
  value?: string[]
  onChange(name: string, value: string[]): void
}

export const ProductCategoriesSelectFilter: FC<ProductCategoriesSelectFilterPropsType> = ({
  name,
  value,
  onChange,
  optionsWrapperMinWidth = 400,
  ...props
}) => {
  const { t } = useI18nProvider('shared.ui.ProductCategoriesSelectFilter')

  const [searchQuery, setSearchQuery] = useState('')

  const { categories, loading } = useProductCategoriesList(searchQuery)

  const options = useMemo(
    () =>
      categories.map(({ id, name }) => ({
        label: name,
        value: id,
      })),
    [categories],
  )

  const handleChange = useCallback(
    (value: string[]) => {
      onChange(name, value)
    },
    [onChange, name],
  )

  const handleSearch = useCallback<SelectOnSearchHandlerType>((value) => {
    setSearchQuery(value ?? '')
  }, [])

  return (
    <Select<string>
      multiselectable
      searchable
      isLoading={loading}
      options={options}
      optionsWrapperMinWidth={optionsWrapperMinWidth}
      placeholder={t('placeholder')}
      searchPlaceholder={t('searchPlaceholder')}
      value={value}
      onChange={handleChange}
      onSearch={handleSearch}
      {...props}
    />
  )
}
