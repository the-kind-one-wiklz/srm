import { Select } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo, useState } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'

interface SelectCitiesFilterPropsType {
  name: string
  value?: string[]
  onChange(name: string, value?: string[]): void
}

export const SelectCitiesFilter: FC<SelectCitiesFilterPropsType> = ({ name, value, onChange }) => {
  const { t } = useI18nProvider('shared.ui.SelectCitiesFormField')
  const [search, setSearch] = useState<string | undefined>()

  const { cities = [], isLoading } = useDarkstoreCitiesMap()

  const dataWithSearch = useMemo(() => cities.map((item) => ({ ...item, search: item.name.toLowerCase() })), [cities])

  const filteredData = useMemo(() => {
    if (!search) {
      return dataWithSearch
    }

    const lowerSearch = search.toLowerCase()

    return dataWithSearch.filter(({ search }) => search.includes(lowerSearch))
  }, [dataWithSearch, search])

  const options = useMemo(() => {
    return filteredData.map(({ id, name }) => ({ value: id, label: name }))
  }, [filteredData])

  const handleChange = useCallback(
    (value?: string[] | null) => {
      onChange(name, value?.length ? value : undefined)
    },
    [onChange, name],
  )

  return (
    <Select<string>
      multiselectable
      searchable
      isLoading={isLoading}
      options={options}
      placeholder={t('placeholder')}
      value={value}
      onChange={handleChange}
      onSearch={setSearch}
    />
  )
}
