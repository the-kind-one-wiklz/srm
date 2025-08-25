import { Flex, GappedFlex } from '@ecom-web/react-backoffice-ui'
import type { FC, ReactNode } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { SubBlock } from 'src/shared/ui/SubBlock/SubBlock'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

interface SupplierContactPropsType {
  name: ReactNode
  email: ReactNode
  phone: ReactNode
  mobilePhone: ReactNode
  position: ReactNode
}

export const SupplierContact: FC<SupplierContactPropsType> = ({ name, email, phone, mobilePhone, position }) => {
  const { t } = useI18nProvider('entities.Supplier.SupplierContact')

  return (
    <SubBlock title={t('title')}>
      <GappedFlex>
        <SubBlockItem title={t('name')}>{name}</SubBlockItem>
        <SubBlockItem title={t('position')}>{position}</SubBlockItem>
        <SubBlockItem title={t('email')}>{email}</SubBlockItem>
      </GappedFlex>
      <GappedFlex>
        <SubBlockItem title={t('phone')}>{phone}</SubBlockItem>
        <SubBlockItem title={t('mobilePhone')}>{mobilePhone}</SubBlockItem>
        <Flex fluid />
      </GappedFlex>
    </SubBlock>
  )
}
