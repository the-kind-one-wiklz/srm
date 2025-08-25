import { Select, type SelectOnSearchHandlerType } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'

import { useGetSuppliersNamesPaginationQuery } from '../model/useGetSuppliersNamesPaginationQuery'

export type SuppliersSelectOnChangeHandlerType = (value?: string[] | null) => void

interface SuppliersSelectPropsType {
  value?: string[]
  onChange: SuppliersSelectOnChangeHandlerType
  placeholder?: string
}

export const SuppliersSelect: FC<SuppliersSelectPropsType> = ({ value, onChange, placeholder }) => {
  const { data, fetchMore, hasNextPage, loading, refetch } = useGetSuppliersNamesPaginationQuery({
    fetchPolicy: 'cache-and-network',
  })

  const options = useMemo(
    () =>
      data.map(({ id, name }) => ({
        label: name,
        value: id,
      })),
    [data],
  )

  const handleSearch = useCallback<SelectOnSearchHandlerType>(
    (value) => {
      void refetch({ srmSuppliersSearchQuery: value || undefined })
    },
    [refetch],
  )

  return (
    <Select<string>
      multiselectable
      searchable
      hasMoreOptions={hasNextPage}
      isLoading={loading}
      options={options}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onLoadMore={fetchMore}
      onSearch={handleSearch}
    />
  )
}
