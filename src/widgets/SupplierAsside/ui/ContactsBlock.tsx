import { GappedFlex } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { GetContactsBySupplierFragment } from 'src/entities/Contact/api/getContactsBySupplier/__generated__/getContactsBySupplier'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { SubBlock } from 'src/shared/ui/SubBlock/SubBlock'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

import { I18N_ROOT_KEY } from '../config/consts'

interface ContactsBlockPropsType {
  contactPersons: GetContactsBySupplierFragment[]
}

export const ContactsBlock: FC<ContactsBlockPropsType> = ({ contactPersons }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.ContactFormFields`)

  return (
    <GappedFlex flexDirection="column">
      {contactPersons.map(({ id, name, jobTitle, phone, email, comments }, index) => (
        <SubBlock key={id} title={t('title', { number: index + 1 })}>
          <GappedFlex>
            <SubBlockItem title={t('name')}>{name}</SubBlockItem>
            <SubBlockItem title={t('position')}>{jobTitle}</SubBlockItem>
          </GappedFlex>
          <GappedFlex>
            <SubBlockItem title={t('phone')}>{phone}</SubBlockItem>
            <SubBlockItem title={t('email')}>{email}</SubBlockItem>
          </GappedFlex>
          <SubBlockItem title={t('comment')}>{comments}</SubBlockItem>
        </SubBlock>
      ))}
    </GappedFlex>
  )
}
