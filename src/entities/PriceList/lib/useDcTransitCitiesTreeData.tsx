import type { TreeDataItemType } from '@ecom-web/react-backoffice-ui'
import _uniq from 'lodash/uniq'
import { useCallback, useMemo } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'
import { type DistributionCenterType, useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'
import { DistributionCenterCityName } from 'src/shared/ui/DistributionCenterCityName'

import { DistributorBadges } from '../ui/DistributorBadges'
import type { GeoValueType } from '../ui/GeoFormField'
import { TreeItem } from '../ui/TreeItem/TreeItem'

import { getCheckboxTreeState } from './getCheckboxTreeState'
import { transformDistributionCenterCityId } from './transformDistributionCenterCityId'
import { useDcCitiesTreeBackbone } from './useDcCitiesTreeBackbone'

export interface UseDcTransitCitiesTreeDataPropsType {
  value: GeoValueType
  readonly?: boolean
  search?: string
  distributionCenters?: Record<string, DistributionCenterType[]>
  isMpsh?: boolean
}

type UseDcTransitCitiesTreeDataType = (props: UseDcTransitCitiesTreeDataPropsType) => {
  isLoading: boolean
  treeData: TreeDataItemType[]
}

export const useDcTransitCitiesTreeData: UseDcTransitCitiesTreeDataType = ({
  value,
  readonly,
  search,
  distributionCenters,
  isMpsh,
}) => {
  const { t } = useI18nProvider('entities.PriceList.TreeItem')
  const { cityMap, isLoading: isCityMapLoading } = useDarkstoreCitiesMap()
  const getDcCitiesTreeBackbone = useDcCitiesTreeBackbone({
    readonly,
    isTransit: true,
  })
  const {
    transitDcGroupedByCityMap,
    distributionCentersMap,
    isLoading: isDistributionCentersLoading,
  } = useDistributionCentersMap()

  const activeCityMap = useMemo(
    () =>
      value.distributionCenters.reduce<Record<string, boolean>>((acc, id) => {
        acc[id] = true
        return acc
      }, {}),
    [value],
  )

  const selectedDirectDcCities = useMemo(
    () =>
      value.distributionCenters.reduce<string[]>((acc, id) => {
        const { dcCityId, transitByDcCityId } = transformDistributionCenterCityId.output(id)

        if (!transitByDcCityId) {
          acc.push(dcCityId)
        }

        return acc
      }, []),
    [value],
  )

  const getIsDisabledWithReason = useCallback<
    (id: string) => {
      isDisabled: boolean
      reason?: string
    }
  >(
    (id) => {
      const { dcCityId } = transformDistributionCenterCityId.output(id)

      if (selectedDirectDcCities.includes(dcCityId)) {
        return {
          isDisabled: true,
          reason: t('selectedInDirect'),
        }
      }

      const selectedDcId = value.distributionCenters.find((id) => id.startsWith(dcCityId))

      if (selectedDcId && id !== selectedDcId) {
        const { transitByDcCityId } = transformDistributionCenterCityId.output(selectedDcId)

        return {
          isDisabled: true,
          reason: transitByDcCityId
            ? t('selectedInOtherTransit', {
                cityName: cityMap?.[transitByDcCityId]?.name ?? '',
              })
            : undefined,
        }
      }

      return { isDisabled: false }
    },
    [selectedDirectDcCities, value.distributionCenters, cityMap, t],
  )

  const getTransitSubtree = useCallback(
    (transitByDcCityId: string, distributionCenters: DistributionCenterType[]) =>
      getDcCitiesTreeBackbone({ distributionCenters, search }).reduce<TreeDataItemType[]>((acc, treeItem) => {
        const { dcCityId } = transformDistributionCenterCityId.output(treeItem.id)
        const itemId = transformDistributionCenterCityId.input({
          dcCityId,
          transitByDcCityId,
        })

        const state = getCheckboxTreeState({ isEveryChecked: !!activeCityMap[itemId] })

        if (!treeItem.children?.length || (readonly && state === 'off')) {
          return acc
        }

        const { isDisabled, reason } = getIsDisabledWithReason(itemId)

        acc.push({
          ...treeItem,
          title: <TreeItem subText={reason}>{treeItem.title}</TreeItem>,
          id: itemId,
          isDisabled,
          state,
        })

        return acc
      }, []),
    [activeCityMap, getDcCitiesTreeBackbone, readonly, search, getIsDisabledWithReason],
  )

  const transitDistributionCentersMap = useMemo(() => {
    if (readonly) {
      return distributionCenters ?? {}
    }
    if (isMpsh) {
      return value.distributionCenters.reduce<Record<string, DistributionCenterType[]>>((acc, id) => {
        const { transitByDcCityId, dcCityId } = transformDistributionCenterCityId.output(id)
        if (!transitByDcCityId && transitDcGroupedByCityMap?.[dcCityId]) {
          acc[dcCityId] = transitDcGroupedByCityMap[dcCityId]
        }
        return acc
      }, {})
    }
    return transitDcGroupedByCityMap ?? {}
  }, [distributionCenters, isMpsh, readonly, transitDcGroupedByCityMap, value.distributionCenters])

  const treeData = useMemo(() => {
    if (isDistributionCentersLoading || !transitDcGroupedByCityMap) {
      return []
    }

    return Object.entries(transitDistributionCentersMap).reduce<TreeDataItemType[]>(
      (acc, [transitByDcCityId, distributionCenters]) => {
        let isSomeChecked = false
        let isEveryChecked = true
        let isAllChildrenDisabled = true

        const distributors = _uniq(distributionCenters.map(({ distributorCode }) => distributorCode))
        const dcList = readonly
          ? distributionCenters
          : Object.values(distributionCentersMap ?? {}).filter(
              ({ targetCityIds, distributorCode, cityId }) =>
                targetCityIds.length &&
                distributors.includes(distributorCode) &&
                (!isMpsh || !selectedDirectDcCities.includes(cityId)),
            )

        const children = getTransitSubtree(transitByDcCityId, dcList).map((treeItem) => {
          if (treeItem.state === 'on') {
            isSomeChecked = true
          } else {
            isEveryChecked = false
          }

          if (!treeItem.isDisabled) {
            isAllChildrenDisabled = false
          }

          return {
            ...treeItem,
            state: readonly ? undefined : treeItem.state,
          }
        })

        const state = getCheckboxTreeState({
          isEveryChecked,
          isSomeChecked,
        })

        if (!children.length || (readonly && state === 'off')) {
          return acc
        }

        acc.push({
          id: transitByDcCityId,
          title: <DistributionCenterCityName isTransit cityName={cityMap?.[transitByDcCityId]?.name ?? ''} />,
          children,
          count: <DistributorBadges distributors={distributors.map((distributor) => ({ code: distributor }))} />,
          state: readonly ? undefined : state,
          isDisabled: isAllChildrenDisabled,
        })

        return acc
      },
      [],
    )
  }, [
    isDistributionCentersLoading,
    transitDcGroupedByCityMap,
    transitDistributionCentersMap,
    readonly,
    distributionCentersMap,
    getTransitSubtree,
    cityMap,
    isMpsh,
    selectedDirectDcCities,
  ])

  return {
    isLoading: isCityMapLoading || isDistributionCentersLoading,
    treeData,
  }
}
