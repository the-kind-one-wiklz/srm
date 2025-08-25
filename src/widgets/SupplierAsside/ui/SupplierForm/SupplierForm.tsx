import { Flex, GappedFlex, LinkButton } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'

import { DEFAULT_CONTACT } from 'src/entities/Contact'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { CONTACTS_ARRAY_FIELD_NAME, I18N_ROOT_KEY } from '../../config/consts'
import { ContactFormField, type ContactFormFieldOnRemoveHandlerType } from '../ContactFormField'

import styles from './SupplierForm.scss'

export const SupplierForm: FC = () => {
  const { I18n } = useI18nProvider(I18N_ROOT_KEY)
  const { control } = useFormContext()

  const { fields, append, remove } = useFieldArray({
    name: CONTACTS_ARRAY_FIELD_NAME,
    keyName: 'id',
    control,
  })

  const handleAppendContact = useCallback(() => {
    append(DEFAULT_CONTACT)
  }, [append])

  const handleRemoveContact = useCallback<ContactFormFieldOnRemoveHandlerType>(
    (index) => {
      remove(index)
    },
    [remove],
  )

  return (
    <GappedFlex flexDirection="column" gapSize="large">
      {fields.map((field, index) => (
        <ContactFormField index={index} key={field.id} onRemove={handleRemoveContact} />
      ))}
      <Flex className={styles.AddButton}>
        <LinkButton icon="plus" onClick={handleAppendContact}>
          <I18n path="addContact" />
        </LinkButton>
      </Flex>
    </GappedFlex>
  )
}
