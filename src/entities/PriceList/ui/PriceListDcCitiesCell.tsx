import type { FC } from 'react'

import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'
import { useDistributionCentersInfo } from 'src/shared/model/useDistributionCentersInfo'
import { DcCitiesCell } from 'src/shared/ui/DcCitiesCell'

import type { PriceListFragment } from '../api/fragmentPriceList/__generated__/fragmentPriceList'

interface PriceListDcCitiesCellPropsType {
  distributionCenters: PriceListFragment['priceListsGeo']['distributionCenters']
}

export const PriceListDcCitiesCell: FC<PriceListDcCitiesCellPropsType> = ({ distributionCenters }) => {
  const { cityMap, isLoading: isCityMapLoading } = useDarkstoreCitiesMap()
  const { selectedDirectCityIds, selectedTransitCityIds } = useDistributionCentersInfo({ distributionCenters })

  if (isCityMapLoading) {
    return null
  }

  const directCities = selectedDirectCityIds.map((cityId) => cityMap?.[cityId]?.name ?? '').sort()
  const transitCities = selectedTransitCityIds.map((cityId) => cityMap?.[cityId]?.name ?? '').sort()

  return <DcCitiesCell directCities={directCities} transitCities={transitCities} />
}
