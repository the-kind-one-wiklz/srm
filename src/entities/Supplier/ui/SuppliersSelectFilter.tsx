import { type FC, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { SuppliersSelect, type SuppliersSelectOnChangeHandlerType } from './SuppliersSelect'

interface SuppliersSelectFilterPropsType {
  name: string
  value?: string[]
  onChange(name: string, value?: string[]): void
}

export const SuppliersSelectFilter: FC<SuppliersSelectFilterPropsType> = ({ name, value, onChange }) => {
  const { t } = useI18nProvider('entities.Supplier.SuppliersSelectFilter')
  const handleChange = useCallback<SuppliersSelectOnChangeHandlerType>(
    (value) => {
      onChange(name, value?.length ? value : undefined)
    },
    [onChange, name],
  )

  return <SuppliersSelect placeholder={t('placeholder')} value={value} onChange={handleChange} />
}
