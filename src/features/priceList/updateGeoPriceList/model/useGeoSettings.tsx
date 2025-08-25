import _uniq from 'lodash/uniq'
import { type Dispatch, useCallback, useEffect, useMemo } from 'react'
import { useLocalStorage } from 'react-use'

import { type SrmDeliverySchemaCode, SrmDistributorCode } from 'src/__generated__/globalTypes'
import { transformDistributionCenterCityId } from 'src/entities/PriceList'
import { useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'

import { transformCopyPasteData } from './transformCopyPasteData'

const CURRENT_VERSION = 2

interface SettingType {
  name: string
  createdAt: number
  params: string
}

type StorageItemsType = { version: 2; settings: SettingType[] } | SettingType[]

const DEFAULT_VALUE: StorageItemsType = {
  version: CURRENT_VERSION,
  settings: [],
}

type UseGeoSettingsType = (params: {
  contractId: string
  deliverySchemaCode: SrmDeliverySchemaCode
}) => [SettingType[], Dispatch<SettingType[]>]

export const useGeoSettings: UseGeoSettingsType = ({ contractId, deliverySchemaCode }) => {
  const [storageItems = DEFAULT_VALUE, setStorageItems] = useLocalStorage<StorageItemsType>(
    `${contractId}_${deliverySchemaCode}_COPY_PASTE_SETTINGS_PRICE_LIST`,
    DEFAULT_VALUE,
  )
  const { distributionCentersMap, isLoading: isDistributionCentersLoading } = useDistributionCentersMap()

  useEffect(() => {
    if (isDistributionCentersLoading || !distributionCentersMap) {
      return
    }

    if ('version' in storageItems) {
      return
    }

    const migratedItems = storageItems.map(({ name, createdAt, params }) => {
      const {
        geoInput: { distributionCenters, cities, darkstores },
      } = transformCopyPasteData.output(params)
      const dcMap: Record<string, { transitCities: string[]; directCities: string[] }> = {}

      distributionCenters.forEach((id) => {
        const items = id.split('_')

        const isTransit = items[0] === '1'
        const dcCityId = items[1]
        const cityId = items[2] || undefined

        if (cityId && dcCityId) {
          if (!dcMap[dcCityId]) {
            dcMap[dcCityId] = { directCities: [], transitCities: [] }
          }

          if (isTransit) {
            dcMap[dcCityId].transitCities.push(cityId)
          } else {
            dcMap[dcCityId].directCities.push(cityId)
          }
        }
      })

      const distributionCentersInput = Object.entries(dcMap).map(([cityId, { directCities, transitCities }]) => ({
        cityId,
        directCities,
        transitCities,
      }))

      const distributionCentersIds = distributionCentersInput.reduce<string[]>((acc, dc) => {
        if (dc.directCities.length) {
          acc.push(transformDistributionCenterCityId.input({ dcCityId: dc.cityId }))
        }
        if (dc.transitCities.length) {
          dc.transitCities.forEach((cityId) => {
            const dcCityId = Object.values(distributionCentersMap).find(
              ({ targetCityIds, distributorCode }) =>
                distributorCode === SrmDistributorCode.SMKT && targetCityIds.includes(cityId),
            )?.cityId
            if (!dcCityId) {
              return
            }
            acc.push(
              transformDistributionCenterCityId.input({
                dcCityId,
                transitByDcCityId: dc.cityId,
              }),
            )
          })
        }
        return acc
      }, [])

      return {
        name,
        createdAt,
        params: transformCopyPasteData.input({
          geoInput: {
            cities,
            darkstores,
            distributionCenters: _uniq(distributionCentersIds),
          },
        }),
      }
    })

    setStorageItems({ version: CURRENT_VERSION, settings: migratedItems })
  }, [distributionCentersMap, isDistributionCentersLoading, setStorageItems, storageItems])

  const saveStorageItems: Dispatch<SettingType[]> = useCallback(
    (settings) => {
      setStorageItems({ version: CURRENT_VERSION, settings })
    },
    [setStorageItems],
  )

  return useMemo(
    () => ['version' in storageItems ? storageItems.settings : storageItems, saveStorageItems],
    [saveStorageItems, storageItems],
  )
}
