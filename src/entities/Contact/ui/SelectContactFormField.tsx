import { SelectFormField } from '@ecom-web/react-backoffice-ui'
import { type FC, useMemo, useState } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import type { GetContactsBySupplierFragment } from '../api/getContactsBySupplier/__generated__/getContactsBySupplier'

interface SelectContactFormFieldPropsType {
  name: string
  contacts: GetContactsBySupplierFragment[]
  isLoading: boolean
}

export const SelectContactFormField: FC<SelectContactFormFieldPropsType> = ({ name, contacts, isLoading }) => {
  const { t } = useI18nProvider('entities.Contact.SelectContactFormField')
  const [searchQuery, setSearchQuery] = useState<string | undefined>()

  const options = useMemo(() => {
    const items = contacts.map(({ id, jobTitle, name }) => ({
      value: id,
      label: name + (jobTitle ? ` - ${jobTitle}` : ''),
    }))

    if (!searchQuery?.trim()) {
      return items
    }

    const lowerSearch = searchQuery.trim().toLowerCase()

    return items.filter(({ label }) => label.toLowerCase().includes(lowerSearch))
  }, [contacts, searchQuery])

  return (
    <SelectFormField<string>
      searchable
      isLoading={isLoading}
      name={name}
      options={options}
      placeholder={t('placeholder')}
      onSearch={setSearchQuery}
    />
  )
}
