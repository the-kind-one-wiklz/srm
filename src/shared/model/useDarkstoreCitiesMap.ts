import _noop from 'lodash/noop'
import { useCallback, useEffect, useState } from 'react'

import type { SrmWarehouse } from 'src/__generated__/globalTypes'

import { type GetCitiesFragment, useGetCitiesLazyQuery } from '../api/getCities/__generated__/getCities'
import { type DarkstoreFragment, useSrmDarkstoresLazyQuery } from '../api/getDarkstores/__generated__/getDarkstores'

export type DarkstoreMapType = Record<string, { name: string; cityId: string; warehouseType: SrmWarehouse }>
export type CityMapType = Record<string, { name: string; darkstoreIds: string[] }>
type CityDarkstoresTreeType = Record<string, string[]>
interface SingletonDataType {
  cities?: GetCitiesFragment[]
  darkstores?: DarkstoreFragment[]
  darkstoreMap?: DarkstoreMapType
  cityMap?: CityMapType
  wasLaunched: boolean
  waitComplete: Promise<void>
}

interface UseDarkstoreCitiesMapResultType {
  cities?: GetCitiesFragment[]
  darkstores?: DarkstoreFragment[]
  darkstoreMap?: DarkstoreMapType
  cityMap?: CityMapType
  isLoading: boolean
}

let resolvePromise = _noop

const singletonData: SingletonDataType = {
  cities: undefined,
  darkstores: undefined,
  darkstoreMap: undefined,
  cityMap: undefined,
  wasLaunched: false,
  waitComplete: new Promise((resolve) => {
    resolvePromise = resolve
  }),
}

export const useDarkstoreCitiesMap = (): UseDarkstoreCitiesMapResultType => {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [getAllCities] = useGetCitiesLazyQuery()
  const [getAllDarkstores] = useSrmDarkstoresLazyQuery()

  useEffect(() => {
    void singletonData.waitComplete.then(() => {
      setIsLoading(false)
    })
  })

  const generateMap = useCallback(async () => {
    singletonData.wasLaunched = true

    const { data: citiesData } = await getAllCities()
    const { data: darkstoresData } = await getAllDarkstores()

    if (!citiesData || !darkstoresData) {
      resolvePromise()

      return
    }

    singletonData.darkstores = [...darkstoresData.srmDarkstores].sort((a, b) => (a.name > b.name ? 1 : -1))

    const darkstoreMap = singletonData.darkstores.reduce<DarkstoreMapType>((acc, darkstore) => {
      acc[darkstore.id] = {
        name: darkstore.name,
        cityId: darkstore.city.id,
        warehouseType: darkstore.warehouseType,
      }

      return acc
    }, {})

    const cityDarkstoresTree = darkstoresData.srmDarkstores.reduce<CityDarkstoresTreeType>((acc, darkstore) => {
      if (!acc[darkstore.city.id]) {
        acc[darkstore.city.id] = []
      }

      acc[darkstore.city.id]?.push(darkstore.id)

      return acc
    }, {})

    singletonData.cities = [...citiesData.srmCities].sort((a, b) => (a.name > b.name ? 1 : -1))

    singletonData.cityMap = singletonData.cities.reduce<CityMapType>((acc, city) => {
      acc[city.id] = {
        name: city.name,
        darkstoreIds: cityDarkstoresTree[city.id] ?? [],
      }

      return acc
    }, {})
    singletonData.darkstoreMap = darkstoreMap
    resolvePromise()
  }, [getAllCities, getAllDarkstores])

  if (!singletonData.wasLaunched) {
    void generateMap()
  }

  return {
    cities: singletonData.cities,
    darkstores: singletonData.darkstores,
    darkstoreMap: singletonData.darkstoreMap,
    cityMap: singletonData.cityMap,
    isLoading,
  }
}
