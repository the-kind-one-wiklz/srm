import { type MissingOptionsResolverHandlerType, SelectFormField } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useState } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { useUsersSelectOptions } from 'src/shared/model/useUsersSelectOptions'

import { I18N_ROOT_KEY } from '../config/consts'

interface SelectCategoryManagerFieldPropsType {
  valueMap: Record<string, string>
}

export const SelectCategoryManagerField: FC<SelectCategoryManagerFieldPropsType> = ({ valueMap }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const [searchQuery, setSearchQuery] = useState<string | undefined>()
  const { options, loading } = useUsersSelectOptions({ searchQuery })

  const missingOptionsResolver = useCallback<MissingOptionsResolverHandlerType<string>>(
    // eslint-disable-next-line @typescript-eslint/require-await
    async (values) => {
      return values.map((value) => ({
        value,
        label: valueMap[value] || '',
      }))
    },
    [valueMap],
  )

  return (
    <SelectFormField<string>
      searchable
      isLoading={loading}
      missingOptionsResolver={missingOptionsResolver}
      name="categoryManagerId"
      options={options}
      placeholder={t('managerPlaceholder')}
      onSearch={setSearchQuery}
    />
  )
}
