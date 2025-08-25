import { isDefined } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { SrmDeliverySchemaCode } from 'src/__generated__/globalTypes'
import { type CityType, type DarkstoreType, useDarkstoreCitiesInfo } from 'src/shared/model/useDarkstoreCitiesInfo'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'
import { useDistributionCentersInfo } from 'src/shared/model/useDistributionCentersInfo'
import { CitiesCell } from 'src/shared/ui/CitiesCell'

import type { PriceListFragment } from '../api/fragmentPriceList/__generated__/fragmentPriceList'

interface PriceListCitiesCellPropsType {
  cities: CityType[]
  darkstores: DarkstoreType[]
  distributionCenters: PriceListFragment['priceListsGeo']['distributionCenters']
  deliverySchemaCode: SrmDeliverySchemaCode
  isNewVersion?: boolean
}

export const PriceListCitiesCell: FC<PriceListCitiesCellPropsType> = ({
  cities,
  darkstores,
  distributionCenters,
  deliverySchemaCode,
  isNewVersion,
}) => {
  const { cityMap } = useDarkstoreCitiesMap()
  const { selectedCities, isLoading: darkstoreCitiesLoading } = useDarkstoreCitiesInfo({
    cities,
    darkstores,
  })
  const { selectedCitiesIds } = useDistributionCentersInfo({ distributionCenters })

  switch (deliverySchemaCode) {
    case SrmDeliverySchemaCode.PROMO_IMPORT: {
      const items = cities
        .map(({ id }) => cityMap?.[id]?.name)
        .filter(isDefined)
        .sort()

      return <CitiesCell cities={items} isNewVersion={isNewVersion} />
    }

    case SrmDeliverySchemaCode.DARKSTORE: {
      if (darkstoreCitiesLoading) {
        return null
      }
      return <CitiesCell cities={selectedCities.map(({ name }) => name).sort()} isNewVersion={isNewVersion} />
    }

    case SrmDeliverySchemaCode.DISTRIBUTION_CENTER: {
      const cityNames = selectedCitiesIds.map((cityId) => cityMap?.[cityId]?.name).filter(isDefined)

      return <CitiesCell cities={cityNames.sort()} isNewVersion={isNewVersion} />
    }

    default:
      return null
  }
}
