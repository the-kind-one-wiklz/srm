import { Text, type TextPropsType } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { SrmPriceListSource } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

interface PriceListSourcePropsType extends TextPropsType {
  source: SrmPriceListSource
}

export const PriceListSource: FC<PriceListSourcePropsType> = ({ source, ...props }) => {
  const { t } = useI18nProvider('entities.PriceList.PriceListSourceMap')

  return <Text {...props}>{t(source)}</Text>
}
