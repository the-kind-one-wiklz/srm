import { Select } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo, useState } from 'react'

import { getAuthorName } from 'src/shared/lib/getAuthorName'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { useGetPriceListsAuthorsPaginationQuery } from '../model/useGetPriceListsAuthorsPaginationQuery'

interface AuthorSelectFilterPropsType {
  name: string
  value?: string[]
  onChange(name: string, value: string[]): void
}

export const AuthorSelectFilter: FC<AuthorSelectFilterPropsType> = ({ name, value, onChange }) => {
  const { t } = useI18nProvider('entities.PriceList.AuthorSelectFilter')
  const [searchQuery, setSearchQuery] = useState<string | undefined>()
  const { data, fetchMore, hasNextPage, loading } = useGetPriceListsAuthorsPaginationQuery({
    variables: { searchQuery },
  })
  const options = useMemo(
    () =>
      data.map((author) => ({
        label: getAuthorName(author),
        value: author.id,
      })),
    [data],
  )
  const handleChange = useCallback(
    (value: string[]) => {
      onChange(name, value)
    },
    [onChange, name],
  )

  return (
    <Select<string>
      isOptionsEllipsis
      multiselectable
      searchable
      hasMoreOptions={hasNextPage}
      isLoading={loading}
      optionTooltipPlacement="top"
      options={options}
      placeholder={t('placeholder')}
      value={value}
      onChange={handleChange}
      onLoadMore={fetchMore}
      onSearch={setSearchQuery}
    />
  )
}
