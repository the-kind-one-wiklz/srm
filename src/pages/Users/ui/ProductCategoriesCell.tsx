import { EMPTY_SYMBOL } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { SrmUserRoleCode } from 'src/__generated__/globalTypes'
import type { ExtendedUserFragment } from 'src/entities/User'
import { useGetProductCategoriesQuery } from 'src/shared/api/getProductCategories/__generated__/getProductCategories'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ArrayCell } from 'src/shared/ui/ArrayCell/ArrayCell'

import { I18N_ROOT_KEY } from '../config/consts'

interface ProductCategoriesCellPropsType {
  productCategories: ExtendedUserFragment['productCategories']
  roleCode: SrmUserRoleCode
}

export const ProductCategoriesCell: FC<ProductCategoriesCellPropsType> = ({ productCategories, roleCode }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UsersTable`)
  const { data, loading } = useGetProductCategoriesQuery()
  const categories = productCategories.map(({ name }) => name)

  if (
    [SrmUserRoleCode.OPERATIONAL_CONTROLLING, SrmUserRoleCode.SUPERVISOR, SrmUserRoleCode.SUPPORT].includes(roleCode)
  ) {
    return <>{t('allCategories')}</>
  }

  if (loading) {
    return null
  }

  if (!productCategories.length) {
    return <>{EMPTY_SYMBOL}</>
  }

  if (data?.srmProductCategories.totalCount === categories.length) {
    return <>{t('allCategories')}</>
  }

  return <ArrayCell isNewVersion items={categories} />
}
