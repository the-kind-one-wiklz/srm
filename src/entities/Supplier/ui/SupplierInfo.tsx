import { GappedFlex } from '@ecom-web/react-backoffice-ui'
import type { FC, ReactNode } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { SubBlock } from 'src/shared/ui/SubBlock/SubBlock'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

interface SupplierInfoPropsType {
  name: ReactNode
  address: ReactNode
  TIN: ReactNode
  productCategoryNames: ReactNode
  kpp: ReactNode
}

export const SupplierInfo: FC<SupplierInfoPropsType> = ({ name, address, TIN, productCategoryNames, kpp }) => {
  const { t } = useI18nProvider('entities.Supplier.SupplierInfo')

  return (
    <SubBlock title={t('title')}>
      <SubBlockItem title={t('name')}>{name}</SubBlockItem>
      <GappedFlex>
        <SubBlockItem title={t('address')}>{address}</SubBlockItem>
        <SubBlockItem title={t('TIN')}>{TIN}</SubBlockItem>
      </GappedFlex>
      <GappedFlex>
        <SubBlockItem title={t('productCategories')}>{productCategoryNames}</SubBlockItem>
        <SubBlockItem title={t('kpp')}>{kpp}</SubBlockItem>
      </GappedFlex>
    </SubBlock>
  )
}
