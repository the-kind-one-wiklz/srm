import { SrmDistributorCode } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import type { DistributionCentersGroupedByCityMapType } from 'src/shared/model/useDistributionCentersMap'

type ValidateIsMmCoverageIncompleteType = (
  partiallyCoveredDc: string[],
  priceListGeoDc: PriceListFragment['priceListsGeo']['distributionCenters'],
  distributionCentersMapGroupedByCity: DistributionCentersGroupedByCityMapType,
) => boolean

export const validateIsMmCoverageIncomplete: ValidateIsMmCoverageIncompleteType = (
  partiallyCoveredDc,
  priceListGeoDc,
  distributionCentersMapGroupedByCity,
) => {
  const selectedDirectDc = priceListGeoDc.filter(({ transitByDc }) => !transitByDc)

  return partiallyCoveredDc.some((dcId) => {
    const { dc } = selectedDirectDc.find(({ dc }) => dc.id === dcId) ?? {}

    if (!dc) {
      return false
    }

    const cityId = dc.dcCity.id
    const mmDc = distributionCentersMapGroupedByCity[cityId]?.find(
      ({ distributorCode }) => distributorCode === SrmDistributorCode.MM,
    )
    const isMmDcExcluded = !!mmDc && !selectedDirectDc.find(({ dc: { id } }) => id === mmDc.id)

    return isMmDcExcluded
  })
}
