import _uniq from 'lodash/uniq'

import type { SrmPriceListsGeoInput } from 'src/__generated__/globalTypes'
import type { DistributionCentersGroupedByCityMapType } from 'src/shared/model/useDistributionCentersMap'

import type { PriceListFragment } from '../api/fragmentPriceList/__generated__/fragmentPriceList'
import { transformDistributionCenterCityId } from '../lib/transformDistributionCenterCityId'
import type { GeoValueType } from '../ui/GeoFormField'

interface TransformGeoFormFieldType {
  input(priceListGeo: PriceListFragment['priceListsGeo']): GeoValueType
  output(
    fieldValue: GeoValueType,
    directCitiesMap: DistributionCentersGroupedByCityMapType,
    transitCitiesMap: DistributionCentersGroupedByCityMapType,
  ): SrmPriceListsGeoInput
}

export const transformGeoFormField: TransformGeoFormFieldType = {
  input: ({ cities, darkstores, distributionCenters }) => {
    const distributionCentersFormValue: string[] = []

    distributionCenters.forEach(({ dc, transitByDc }) => {
      distributionCentersFormValue.push(
        transformDistributionCenterCityId.input({
          dcCityId: dc.dcCity.id,
          transitByDcCityId: transitByDc?.dcCity.id,
        }),
      )
    })

    return {
      cities: cities.map(({ id }) => id),
      darkstores: darkstores.map(({ id }) => id),
      distributionCenters: _uniq(distributionCentersFormValue),
    }
  },
  output: ({ cities, darkstores, distributionCenters }, directCitiesMap, transitCitiesMap) => {
    const distributionCentersInput: SrmPriceListsGeoInput['distributionCenters'] = []

    distributionCenters.forEach((id) => {
      const { dcCityId, transitByDcCityId } = transformDistributionCenterCityId.output(id)

      if (transitByDcCityId) {
        transitCitiesMap[transitByDcCityId]?.forEach(
          ({ id: transitByDcId, distributorCode: transitDistributorCode }) => {
            directCitiesMap[dcCityId]?.forEach(({ id, distributorCode }) => {
              if (distributorCode !== transitDistributorCode) {
                return
              }

              distributionCentersInput.push({
                id,
                transitByDcId,
              })
            })
          },
        )
      } else {
        directCitiesMap[dcCityId]?.forEach(({ id }) => {
          distributionCentersInput.push({
            id,
          })
        })
      }
    })

    return {
      citiesIds: cities,
      darkstoresIds: darkstores,
      distributionCenters: distributionCentersInput,
    }
  },
}
