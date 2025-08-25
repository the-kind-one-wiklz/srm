import _uniq from 'lodash/uniq'

import { SrmDistributorCode } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'

type UseDistributionCentersInfoType = (props: {
  distributionCenters: PriceListFragment['priceListsGeo']['distributionCenters']
}) => {
  selectedDirectCityIds: string[]
  selectedCitiesIds: string[]
  selectedTransitCityIds: string[]
  selectedTransitCityChildrenIds: string[]
}

export const useDistributionCentersInfo: UseDistributionCentersInfoType = ({ distributionCenters }) => {
  let selectedDirectCityIds: string[] = []
  let selectedCitiesIds: string[] = []
  let selectedTransitCityIds: string[] = []
  const selectedTransitCityChildrenIds: string[] = []

  distributionCenters.forEach(({ dc: { dcCity, targetCities, distributorCode }, transitByDc }) => {
    if (!targetCities) {
      return
    }

    if (distributorCode !== SrmDistributorCode.MM) {
      selectedCitiesIds = _uniq([...selectedCitiesIds, ...targetCities.map(({ id }) => id)])
    }

    if (transitByDc) {
      selectedTransitCityIds = _uniq([...selectedTransitCityIds, transitByDc.dcCity.id])
    } else {
      selectedDirectCityIds = _uniq([...selectedDirectCityIds, dcCity.id])
    }
  })

  return {
    selectedDirectCityIds,
    selectedCitiesIds,
    selectedTransitCityIds,
    selectedTransitCityChildrenIds,
  }
}
