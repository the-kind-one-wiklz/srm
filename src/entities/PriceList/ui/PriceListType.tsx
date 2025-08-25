import { Text, type TextPropsType } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { SrmPriceListType } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

interface PriceListTypePropsType extends TextPropsType {
  type: SrmPriceListType
}

export const PriceListType: FC<PriceListTypePropsType> = ({ type, ...props }) => {
  const { t } = useI18nProvider('entities.PriceList.PriceListTypeMap')

  return <Text {...props}>{t(type)}</Text>
}
