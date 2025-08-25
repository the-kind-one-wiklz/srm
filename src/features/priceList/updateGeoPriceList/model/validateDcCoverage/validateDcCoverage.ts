import _xor from 'lodash/xor'

import type { PriceListFragment } from 'src/entities/PriceList'
import type { DistributionCenterMapType } from 'src/shared/model/useDistributionCentersMap'

type ValidateDcCoverageType = (
  input: PriceListFragment['priceListsGeo']['distributionCenters'],
  distributionCentersMap: DistributionCenterMapType,
) => string[]

export const validateDcCoverage: ValidateDcCoverageType = (input, distributionCentersMap) => {
  const partiallyCoveredDc: string[] = []

  for (const priceListsGeoDc of input) {
    const {
      dc: { id, targetCities },
    } = priceListsGeoDc

    const ids = targetCities?.map(({ id }) => id) ?? []
    const isPartiallyCovered = !!_xor(ids, distributionCentersMap[id]?.targetCityIds).length

    if (isPartiallyCovered) {
      partiallyCoveredDc.push(id)
    }
  }

  return partiallyCoveredDc
}
