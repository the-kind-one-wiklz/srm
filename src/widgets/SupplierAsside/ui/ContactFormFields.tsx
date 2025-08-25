import { FormFlex, InputFormField, PhoneNumberFormField } from '@ecom-web/react-backoffice-ui'
import { type FC, useMemo } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { HiddenInputForm } from 'src/shared/ui/HiddenInputForm'
import { SubBlock } from 'src/shared/ui/SubBlock/SubBlock'

import { I18N_ROOT_KEY } from '../config/consts'

interface ContactFormFieldsPropsType {
  namePrefix?: string
  disabled?: boolean
  index: number
}

export const ContactFormFields: FC<ContactFormFieldsPropsType> = ({ namePrefix, disabled, index }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.ContactFormFields`)

  const nameRules = useMemo(() => ({ required: t('emptyName') }), [t])

  return (
    <SubBlock title={t('title', { number: index })}>
      <FormFlex flexDirection="column">
        <FormFlex>
          <HiddenInputForm id="id" name={`${namePrefix}id`} />
          <InputFormField
            disabled={disabled}
            id="name"
            label={t('name')}
            name={`${namePrefix}name`}
            rules={nameRules}
          />
          <InputFormField disabled={disabled} id="jobTitle" label={t('position')} name={`${namePrefix}jobTitle`} />
        </FormFlex>
        <FormFlex>
          <PhoneNumberFormField disabled={disabled} id="phone" label={t('phone')} name={`${namePrefix}phone`} />
          <InputFormField disabled={disabled} id="email" label={t('email')} name={`${namePrefix}email`} />
        </FormFlex>
        <InputFormField disabled={disabled} id="comments" label={t('comment')} name={`${namePrefix}comments`} />
      </FormFlex>
    </SubBlock>
  )
}
