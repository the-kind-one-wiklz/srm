import { SrmDistributorCode } from 'src/__generated__/globalTypes'
import type { DistributionCenterMapType } from 'src/shared/model/useDistributionCentersMap'

import { validateDcCoverage } from './validateDcCoverage'

const createPriceListsGeoDc = (cityId: string, targetCityIds: string[]) => ({
  dc: {
    id: cityId,
    dcCity: {
      id: cityId,
    },
    targetCities: targetCityIds.map((id) => ({ id })),
    supportsTransit: false,
    distributorCode: SrmDistributorCode.SMKT,
  },
})

const DISTRIBUTION_CENTERS_MAP = {
  Казань: {
    id: 'Казань',
    cityId: 'Казань',
    targetCityIds: ['Казань', 'Альметьевск', 'Киров'],
    supportsTransit: false,
    distributorCode: SrmDistributorCode.SMKT,
  },
  Москва: {
    id: 'Москва',
    cityId: 'Москва',
    targetCityIds: ['Брянск', 'Москва', 'Рязань'],
    supportsTransit: false,
    distributorCode: SrmDistributorCode.SMKT,
  },
} satisfies DistributionCenterMapType

describe('validateDcCoverage util', () => {
  test('должен вернуть пустой список  для пустой географии', () => {
    const result = validateDcCoverage([], DISTRIBUTION_CENTERS_MAP)
    expect(result).toEqual([])
  })

  test('должен вернуть пустой список для полного покрытия РЦ', () => {
    const input = [
      createPriceListsGeoDc('Казань', DISTRIBUTION_CENTERS_MAP['Казань'].targetCityIds),
      createPriceListsGeoDc('Москва', DISTRIBUTION_CENTERS_MAP['Москва'].targetCityIds),
    ]
    const result = validateDcCoverage(input, DISTRIBUTION_CENTERS_MAP)
    expect(result).toEqual([])
  })

  test('должен вернуть список id РЦ с неполным покрытием', () => {
    const input = [
      createPriceListsGeoDc('Казань', ['Казань', 'Рязань', 'Брянск']),
      createPriceListsGeoDc('Москва', ['Рязань']),
    ]
    const result = validateDcCoverage(input, DISTRIBUTION_CENTERS_MAP)
    expect(result).toEqual(['Казань', 'Москва'])
  })
})
