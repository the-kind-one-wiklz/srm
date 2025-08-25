import { Button, Flex, Text } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { SrmDeliverySchemaCode, SrmPriceListType } from 'src/__generated__/globalTypes'
import { PriceListCitiesCell, PriceListDcCitiesCell, type PriceListFragment } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { DeliverySchemaCodeText } from 'src/shared/ui/DeliverySchemaCodeText'
import { SubBlock } from 'src/shared/ui/SubBlock/SubBlock'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

import { I18N_ROOT_KEY } from '../../config/consts'

import styles from './GeoBlock.scss'

interface GeoBlockPropsType {
  priceList: PriceListFragment
  onGeoClick(): void
}

export const GeoBlock: FC<GeoBlockPropsType> = ({ priceList, onGeoClick }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.geo`)
  const { priceListsGeo, type } = priceList
  const isPromoImport = type === SrmPriceListType.PROMO_IMPORT

  return (
    <SubBlock
      renderHeader={() => (
        <Flex alignItems="center" justifyContent="space-between">
          <Text isBold>{t('title')}</Text>

          {!isPromoImport && (
            <Button color="ghost" size="small" onClick={onGeoClick}>
              {t('button')}
            </Button>
          )}
        </Flex>
      )}
    >
      <div className={!isPromoImport ? styles.Row : undefined}>
        {!isPromoImport && (
          <SubBlockItem title={t('deliverySchemaCode')}>
            <DeliverySchemaCodeText isShort code={priceListsGeo.deliverySchemaCode} />
          </SubBlockItem>
        )}

        {!isPromoImport && priceListsGeo.deliverySchemaCode === SrmDeliverySchemaCode.DISTRIBUTION_CENTER && (
          <SubBlockItem title={t('dcCities')}>
            <PriceListDcCitiesCell distributionCenters={priceListsGeo.distributionCenters} />
          </SubBlockItem>
        )}

        <SubBlockItem title={t('cities')}>
          <PriceListCitiesCell {...priceListsGeo} />
        </SubBlockItem>
      </div>
    </SubBlock>
  )
}
