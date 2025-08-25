import { useDarkstoreCitiesMap } from './useDarkstoreCitiesMap'

export interface DarkstoreType extends Record<string, unknown> {
  id: string
}
export interface CityType extends Record<string, unknown> {
  id: string
}

interface SelectedCityType {
  name: string
  selectedDarkstoresCount: number
  totalDarkstoresCount: number
}

type UseDarkstoreCitiesInfoType = (params: { darkstores?: DarkstoreType[]; cities?: CityType[] }) => {
  totalCitiesCount: number
  selectedDarkstoresCount: number
  totalDarkstoresCount: number
  selectedCities: SelectedCityType[]
  isLoading: boolean
}

export const useDarkstoreCitiesInfo: UseDarkstoreCitiesInfoType = ({ cities, darkstores }) => {
  const { cityMap = {}, darkstoreMap = {}, isLoading: dataLoading } = useDarkstoreCitiesMap()

  if (dataLoading) {
    return {
      totalCitiesCount: 0,
      selectedCities: [],
      selectedDarkstoresCount: 0,
      totalDarkstoresCount: 0,
      isLoading: true,
    }
  }

  const selectedCities: SelectedCityType[] = []
  let selectedDarkstoresCount = darkstores?.length ?? 0

  cities?.forEach(({ id }) => {
    const cityData = cityMap[id]

    if (cityData) {
      selectedCities.push({
        name: cityData.name,
        selectedDarkstoresCount: cityData.darkstoreIds.length,
        totalDarkstoresCount: cityData.darkstoreIds.length,
      })
      selectedDarkstoresCount = selectedDarkstoresCount + cityData.darkstoreIds.length
    } else {
      console.error('Неизвестный id города: ', id)
    }
  })

  const citiesCounter: Record<string, number> = {}

  darkstores?.forEach(({ id }) => {
    const darkstoreData = darkstoreMap[id]

    if (darkstoreData) {
      const currentValue = citiesCounter[darkstoreData.cityId] || 0

      citiesCounter[darkstoreData.cityId] = currentValue + 1
    } else {
      console.error('Неизвестный id даркстора: ', id)
    }
  })

  Object.entries(citiesCounter).forEach(([id, count]) => {
    const cityData = cityMap[id]

    if (cityData) {
      selectedCities.push({
        name: cityData.name,
        selectedDarkstoresCount: count,
        totalDarkstoresCount: cityData.darkstoreIds.length,
      })
    } else {
      console.error('Неизвестный id города: ', id)
    }
  })

  const citiesWithDarkstoresCount = Object.values(cityMap).reduce((acc, { darkstoreIds }) => {
    if (darkstoreIds.length) {
      return acc + 1
    }

    return acc
  }, 0)

  return {
    totalCitiesCount: citiesWithDarkstoresCount,
    selectedCities,
    selectedDarkstoresCount,
    totalDarkstoresCount: Object.keys(darkstoreMap).length,
    isLoading: false,
  }
}
