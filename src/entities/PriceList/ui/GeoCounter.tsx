import { Text } from '@ecom-web/react-backoffice-ui'
import { type FC, useMemo } from 'react'

import { SrmDeliverySchemaCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDarkstoreCitiesInfo } from 'src/shared/model/useDarkstoreCitiesInfo'
import { useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'

import type { GeoValueType } from './GeoFormField'

export interface GeoCounterPropsType {
  deliverySchemaCode?: SrmDeliverySchemaCode
  entities: GeoValueType
}

export const GeoCounter: FC<GeoCounterPropsType> = ({ deliverySchemaCode, entities }) => {
  const { I18n, t } = useI18nProvider('entities.PriceList.GeoCounter')

  const { darkstores, cities } = useMemo(
    () => ({
      darkstores: entities.darkstores.map((id) => ({ id })),
      cities: entities.cities.map((id) => ({ id })),
    }),
    [entities],
  )

  const {
    totalDarkstoresCount,
    totalCitiesCount,
    selectedCities,
    selectedDarkstoresCount,
    isLoading: isDarkstoresLoading,
  } = useDarkstoreCitiesInfo({
    darkstores,
    cities,
  })
  const { directDcGroupedByCityMap, isLoading: isDistributionCentersLoading } = useDistributionCentersMap()
  const totalDirectDcCitiesCount = Object.keys(directDcGroupedByCityMap ?? {}).length

  if (!deliverySchemaCode || isDarkstoresLoading || isDistributionCentersLoading) {
    return null
  }

  return (
    <div>
      <Text size="p2">
        {deliverySchemaCode === SrmDeliverySchemaCode.DARKSTORE && (
          <I18n
            path="darkstore.count"
            values={{
              darkstoresCount: t('darkstore.darkstoresCount', {
                selectedCount: selectedDarkstoresCount,
                count: totalDarkstoresCount,
              }),
              citiesCount: t('darkstore.citiesCount', {
                selectedCount: selectedCities.length,
                count: totalCitiesCount,
              }),
            }}
          />
        )}
        {deliverySchemaCode === SrmDeliverySchemaCode.DISTRIBUTION_CENTER && (
          <I18n
            path="distribution_center.count"
            values={{ selectedCount: entities.distributionCenters.length, count: totalDirectDcCitiesCount }}
          />
        )}
      </Text>
    </div>
  )
}
