import { Select, type SelectOnSearchHandlerType } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'

import { useI18nProvider } from '../lib/i18n'
import { useGetProductsPaginationQuery } from '../model/useGetProductsPaginationQuery'

interface ProductsSelectFilterPropsType {
  name: string
  value?: string[]
  onChange(name: string, value: string[]): void
}

export const ProductsSelectFilter: FC<ProductsSelectFilterPropsType> = ({ name, value, onChange }) => {
  const { t } = useI18nProvider('shared.ui.ProductsSelectFilter')
  const { data, fetchMore, hasNextPage, refetch, loading } = useGetProductsPaginationQuery()

  const options = useMemo(
    () =>
      data.map(({ id, name }) => ({
        label: name,
        value: id,
      })),
    [data],
  )
  const handleChange = useCallback(
    (value: string[]) => {
      onChange(name, value)
    },
    [onChange, name],
  )

  const handleSearch = useCallback<SelectOnSearchHandlerType>(
    (value) => {
      void refetch({ searchQuery: value || undefined })
    },
    [refetch],
  )

  return (
    <Select<string>
      isOptionsEllipsis
      multiselectable
      searchable
      hasMoreOptions={hasNextPage}
      isLoading={loading}
      options={options}
      optionsWrapperMinWidth={400}
      placeholder={t('placeholder')}
      searchPlaceholder={t('searchPlaceholder')}
      value={value}
      onChange={handleChange}
      onLoadMore={fetchMore}
      onSearch={handleSearch}
    />
  )
}
