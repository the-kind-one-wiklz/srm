import { Button, Flex, InfoBlock, Note, Text } from '@ecom-web/react-backoffice-ui'
import { type FC, useMemo } from 'react'

import { SrmPriceListSource, SrmPriceListType, SrmWarningCode } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import { getIsMpshPriceListGeoEditable } from 'src/features/priceList/updateGeoPriceList'
import { ReactComponent as WarningIcon } from 'src/shared/icons/warning.svg'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'

import styles from './PriceListNotes.scss'

interface WarningsPropsType {
  priceListGeo: PriceListFragment['priceListsGeo']
  type: SrmPriceListType
  source: SrmPriceListSource
  warnings: PriceListFragment['warnings']
  isInappropriateStatusForEditing: boolean
  onGeoClick(): void
}

export const PriceListNotes: FC<WarningsPropsType> = ({
  source,
  warnings,
  priceListGeo,
  isInappropriateStatusForEditing,
  type,
  onGeoClick,
}) => {
  const { t, I18n } = useI18nProvider(`${I18N_ROOT_KEY}.PriceListNotes`)
  const isManualSource = source === SrmPriceListSource.MANUAL
  const isMpsh = source === SrmPriceListSource.MPSH
  const isPromotron = source === SrmPriceListSource.PROMOTRON
  const hasGeoButton = useMemo(
    () => (isMpsh ? getIsMpshPriceListGeoEditable(priceListGeo) : false),
    [isMpsh, priceListGeo],
  )

  if ((isManualSource || (isMpsh && isInappropriateStatusForEditing)) && warnings.length === 0) {
    return null
  }

  return (
    <Flex className={styles.PriceListNotes} flexDirection="column">
      {isPromotron && <Note>{t('promotron')}</Note>}
      {isMpsh && !isInappropriateStatusForEditing && (
        <div className={styles.MpshNote}>
          <Note>
            {hasGeoButton ? (
              <Flex alignItems="center" justifyContent="space-between">
                <Text>{t('mpshGeoUpdateAvailable')}</Text>
                <Button className={styles.GeoButton} color="ghost" size="medium" onClick={onGeoClick}>
                  {t('geoButton')}
                </Button>
              </Flex>
            ) : (
              t('mpsh')
            )}
          </Note>
        </div>
      )}
      {warnings.map(({ code }) =>
        type === SrmPriceListType.PROMO && code === SrmWarningCode.MISSING_REGULAR_PRICE ? (
          <InfoBlock
            color="warning"
            key={code}
            title={
              <Text>
                <I18n
                  components={{ Icon: <WarningIcon className={styles.PromoWarningIcon} /> }}
                  path={`promoWarningsMap.${code}`}
                />
              </Text>
            }
          />
        ) : (
          <InfoBlock color="warning" key={code} title={t(`warningsMap.${code}`)} />
        ),
      )}
    </Flex>
  )
}
