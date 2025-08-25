import { Select } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useState } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { useUsersSelectOptions } from 'src/shared/model/useUsersSelectOptions'

import { I18N_ROOT_KEY } from '../config/consts'

interface CategoryManagerSelectFilterPropsType {
  name: string
  value?: string[]
  onChange(name: string, value: string[]): void
}

export const CategoryManagerSelectFilter: FC<CategoryManagerSelectFilterPropsType> = ({ name, value, onChange }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.SuppliersFilter`)
  const [searchQuery, setSearchQuery] = useState<string | undefined>()
  const { options, loading } = useUsersSelectOptions({ searchQuery })
  const handleChange = useCallback(
    (value: string[]) => {
      onChange(name, value)
    },
    [onChange, name],
  )

  return (
    <Select<string>
      multiselectable
      searchable
      isLoading={loading}
      options={options}
      placeholder={t('categoryManagerPlaceholder')}
      value={value}
      onChange={handleChange}
      onSearch={setSearchQuery}
    />
  )
}
