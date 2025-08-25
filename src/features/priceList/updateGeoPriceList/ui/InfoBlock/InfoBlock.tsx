import { EllipsisTooltip, GappedFlex, Text } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { type SrmDeliverySchemaCode, SrmPriceListSource, type SrmPriceListType } from 'src/__generated__/globalTypes'
import { PriceListSource, PriceListType } from 'src/entities/PriceList'
import { getDateCell } from 'src/shared/lib/getDateCell'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { DeliverySchemaCodeText } from 'src/shared/ui/DeliverySchemaCodeText'
import { SubBlock } from 'src/shared/ui/SubBlock/SubBlock'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

import styles from './InfoBlock.scss'

interface InfoBlockPropsType {
  deliverySchemaCode: SrmDeliverySchemaCode
  endDate?: string | null
  name: string
  source: SrmPriceListSource
  startDate: string
  type: SrmPriceListType
}

export const InfoBlock: FC<InfoBlockPropsType> = ({ deliverySchemaCode, endDate, name, source, startDate, type }) => {
  const { t } = useI18nProvider('features.priceList.updateGeoPriceList.InfoBlock')

  return (
    <SubBlock>
      <SubBlockItem title={t('name')}>
        {source === SrmPriceListSource.MPSH ? (
          <GappedFlex gapSize="xsmall">
            <EllipsisTooltip placement="top">{name}</EllipsisTooltip>
            <Text color="gray-light">•</Text>
            <PriceListSource className={styles.Source} source={source} />
          </GappedFlex>
        ) : (
          <EllipsisTooltip placement="top">{name}</EllipsisTooltip>
        )}
      </SubBlockItem>
      <GappedFlex>
        <SubBlockItem title={t('type')}>
          <PriceListType type={type} />
        </SubBlockItem>
        <SubBlockItem title={t('deliverySchema')}>
          <DeliverySchemaCodeText isShort code={deliverySchemaCode} />
        </SubBlockItem>
      </GappedFlex>
      <GappedFlex>
        <SubBlockItem title={t('startDate')}>{getDateCell(startDate)}</SubBlockItem>
        <SubBlockItem title={t('endDate')}>{getDateCell(endDate)}</SubBlockItem>
      </GappedFlex>
    </SubBlock>
  )
}
