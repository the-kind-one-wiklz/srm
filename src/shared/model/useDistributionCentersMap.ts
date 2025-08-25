import { filterQueryData } from '@ecom-web/react-gql'
import _noop from 'lodash/noop'
import { useCallback, useEffect, useState } from 'react'

import type { SrmDistributorCode } from 'src/__generated__/globalTypes'

import { useDarkstoreCitiesMap } from './useDarkstoreCitiesMap'
import { useGetAllDistributionCenters } from './useGetAllDistributionCenters'

export interface DistributionCenterType {
  cityId: string
  distributorCode: SrmDistributorCode
  id: string
  supportsTransit: boolean
  targetCityIds: string[]
}

export type DistributionCenterMapType = Record<string, DistributionCenterType>
export type DistributionCentersGroupedByCityMapType = Record<string, DistributionCenterType[]>

interface SingletonDataType {
  distributionCentersMap: DistributionCenterMapType | null
  directDcGroupedByCityMap: DistributionCentersGroupedByCityMapType | null
  transitDcGroupedByCityMap: DistributionCentersGroupedByCityMapType | null
  isLaunched: boolean
  waitComplete: Promise<void>
}

type UseDistributionCentersMapType = () => {
  distributionCentersMap: DistributionCenterMapType | null
  directDcGroupedByCityMap: DistributionCentersGroupedByCityMapType | null
  transitDcGroupedByCityMap: DistributionCentersGroupedByCityMapType | null
  isLoading: boolean
}

let resolvePromise = _noop

const singletonData: SingletonDataType = {
  distributionCentersMap: null,
  directDcGroupedByCityMap: null,
  transitDcGroupedByCityMap: null,
  isLaunched: false,
  waitComplete: new Promise((resolve) => {
    resolvePromise = resolve
  }),
}

export const useDistributionCentersMap: UseDistributionCentersMapType = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const { makeQuery } = useGetAllDistributionCenters()
  const { cityMap } = useDarkstoreCitiesMap()

  const generateMap = useCallback(async () => {
    void singletonData.waitComplete.then(() => {
      setIsLoading(false)
    })

    if (singletonData.isLaunched) {
      return
    }

    singletonData.isLaunched = true
    const { data } = await makeQuery()
    const distributionCenters = filterQueryData(data.srmDistributionCenters)

    const distributionCentersMap: DistributionCenterMapType = {}
    const directDcGroupedByCityMap: DistributionCentersGroupedByCityMapType = {}
    const transitDcGroupedByCityMap: DistributionCentersGroupedByCityMapType = {}

    distributionCenters
      .sort((a, b) => ((cityMap?.[a.dcCity.id]?.name ?? '') > (cityMap?.[b.dcCity.id]?.name ?? '') ? 1 : -1))
      .forEach(({ dcCity: { id: cityId }, id, distributorCode, targetCities, supportsTransit }) => {
        const item = {
          cityId,
          id,
          distributorCode,
          supportsTransit,
          targetCityIds:
            targetCities
              ?.map(({ id }) => id)
              .sort((a, b) => ((cityMap?.[a]?.name ?? '') > (cityMap?.[b]?.name ?? '') ? 1 : -1)) ?? [],
        }
        distributionCentersMap[id] = item

        if (item.targetCityIds.length) {
          if (!directDcGroupedByCityMap[cityId]) {
            directDcGroupedByCityMap[cityId] = []
          }
          directDcGroupedByCityMap[cityId].push(item)
        }

        if (supportsTransit) {
          if (!transitDcGroupedByCityMap[cityId]) {
            transitDcGroupedByCityMap[cityId] = []
          }
          transitDcGroupedByCityMap[cityId].push(item)
        }
      })

    singletonData.distributionCentersMap = distributionCentersMap
    singletonData.directDcGroupedByCityMap = directDcGroupedByCityMap
    singletonData.transitDcGroupedByCityMap = transitDcGroupedByCityMap
    resolvePromise()
  }, [makeQuery, cityMap])

  useEffect(() => {
    if (!cityMap) {
      return
    }

    void generateMap()
  }, [cityMap, generateMap])

  return {
    isLoading,
    distributionCentersMap: singletonData.distributionCentersMap,
    directDcGroupedByCityMap: singletonData.directDcGroupedByCityMap,
    transitDcGroupedByCityMap: singletonData.transitDcGroupedByCityMap,
  }
}
