import { Text, type TreeDataItemType } from '@ecom-web/react-backoffice-ui'
import { useCallback, useMemo } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { type DistributionCenterType, useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'

import type { GeoValueType } from '../ui/GeoFormField'
import { TreeItem } from '../ui/TreeItem/TreeItem'

import { getCheckboxTreeState } from './getCheckboxTreeState'
import { transformDistributionCenterCityId } from './transformDistributionCenterCityId'
import { useDcCitiesTreeBackbone } from './useDcCitiesTreeBackbone'

type GetIsDisabledWithReasonType = (id: string) => {
  isDisabled: boolean
  reason?: string
  disabledTooltipOptions?: TreeDataItemType['disabledTooltipOptions']
}

export interface UseDcCitiesTreeDataPropsType {
  value: GeoValueType
  readonly?: boolean
  search?: string
  distributionCenters?: DistributionCenterType[]
  isMpsh?: boolean
}

type UseDcCitiesTreeDataType = (props: UseDcCitiesTreeDataPropsType) => {
  isLoading: boolean
  treeData: TreeDataItemType[]
}

export const useDcCitiesTreeData: UseDcCitiesTreeDataType = ({
  value,
  readonly,
  search,
  distributionCenters,
  isMpsh,
}) => {
  const { t } = useI18nProvider('entities.PriceList.TreeItem')
  const { distributionCentersMap, transitDcGroupedByCityMap, isLoading } = useDistributionCentersMap()

  const selectedTransitDcCities = useMemo(
    () =>
      value.distributionCenters.reduce<string[]>((acc, id) => {
        const { dcCityId, transitByDcCityId } = transformDistributionCenterCityId.output(id)

        if (transitByDcCityId) {
          acc.push(dcCityId)
        }

        return acc
      }, []),
    [value],
  )

  const activeCityMap = useMemo(
    () =>
      value.distributionCenters.reduce<Record<string, boolean>>((acc, id) => {
        acc[id] = true
        return acc
      }, {}),
    [value.distributionCenters],
  )

  const getIsDisabledWithReason: GetIsDisabledWithReasonType = useCallback(
    (id) => {
      const { dcCityId } = transformDistributionCenterCityId.output(id)

      const isSelectedInTransit = selectedTransitDcCities.includes(dcCityId)
      const isSelectedInDirect = activeCityMap[id]

      let isDisabled = false
      let reason: string | undefined
      let tooltipContent: string | undefined

      if (isMpsh) {
        isDisabled = true
        tooltipContent = t('noDirectOptionTransitOnly')

        if (isSelectedInDirect) {
          tooltipContent = transitDcGroupedByCityMap?.[dcCityId]?.length
            ? t('cannotUnselectUseTransit')
            : t('cannotUnselectDirectOnly')
          reason = t('selectedInMpsh')
        }
      }

      if (isSelectedInTransit) {
        isDisabled = true
        reason = t('selectedInTransit')
      }

      const disabledTooltipOptions: TreeDataItemType['disabledTooltipOptions'] = tooltipContent
        ? {
            content: <Text whiteSpace="pre-line">{tooltipContent}</Text>,
            placement: 'top-end',
          }
        : undefined

      return {
        isDisabled,
        reason,
        disabledTooltipOptions,
      }
    },
    [activeCityMap, isMpsh, selectedTransitDcCities, t, transitDcGroupedByCityMap],
  )

  const getDcCitiesTreeBackbone = useDcCitiesTreeBackbone({
    readonly,
  })
  const treeBackbone = useMemo(
    () =>
      getDcCitiesTreeBackbone({
        distributionCenters: readonly
          ? (distributionCenters ?? [])
          : Object.values(distributionCentersMap ?? {}).filter(({ targetCityIds }) => targetCityIds.length),
        search,
      }),
    [distributionCenters, distributionCentersMap, getDcCitiesTreeBackbone, readonly, search],
  )

  const treeData: TreeDataItemType[] = useMemo(() => {
    const items: TreeDataItemType[] = []

    treeBackbone.forEach((treeItem) => {
      const { id, title, children } = treeItem
      const state = getCheckboxTreeState({ isEveryChecked: !!activeCityMap[id] })

      if (!children?.length || (readonly && state === 'off')) {
        return
      }

      const { isDisabled, disabledTooltipOptions, reason } = getIsDisabledWithReason(id)

      items.push({
        ...treeItem,
        title: <TreeItem subText={isDisabled && !readonly ? reason : undefined}>{title}</TreeItem>,
        isDisabled,
        disabledTooltipOptions,
        state: readonly ? undefined : state,
      })
    })

    return items
  }, [treeBackbone, activeCityMap, readonly, getIsDisabledWithReason])

  return {
    isLoading,
    treeData,
  }
}
