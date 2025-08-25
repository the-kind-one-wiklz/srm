import { type FC, useCallback } from 'react'

import { SuppliersSelect, type SuppliersSelectOnChangeHandlerType } from 'src/entities/Supplier'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'

interface SuppliersSelectFilterPropsType {
  name: string
  value?: string[]
  onChange(name: string, value?: string[] | null): void
}

export const SuppliersSelectFilter: FC<SuppliersSelectFilterPropsType> = ({ name, value, onChange }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.SuppliersFilter`)
  const handleChange = useCallback<SuppliersSelectOnChangeHandlerType>(
    (value) => {
      onChange(name, value)
    },
    [onChange, name],
  )

  return <SuppliersSelect placeholder={t('suppliersPlaceholder')} value={value} onChange={handleChange} />
}
