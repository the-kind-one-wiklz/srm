import type { TreeDataItemType } from '@ecom-web/react-backoffice-ui'
import _groupBy from 'lodash/groupBy'
import _sortBy from 'lodash/sortBy'
import { useCallback } from 'react'

import { SrmDistributorCode } from 'src/__generated__/globalTypes'
import { useGetDistributorName } from 'src/shared/lib/getDistributorName'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'
import { type DistributionCenterType, useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'
import { DistributionCenterCityName } from 'src/shared/ui/DistributionCenterCityName'

import { DistributorBadges } from '../ui/DistributorBadges'
import { TreeItem } from '../ui/TreeItem/TreeItem'

import { transformDistributionCenterCityId } from './transformDistributionCenterCityId'

type UseDcCitiesTreeBackboneReturnType = (params: {
  search?: string
  distributionCenters: DistributionCenterType[]
}) => TreeDataItemType[]
type UseDcCitiesTreeBackboneType = (params: {
  readonly?: boolean
  isTransit?: boolean
}) => UseDcCitiesTreeBackboneReturnType

export const useDcCitiesTreeBackbone: UseDcCitiesTreeBackboneType = ({ readonly, isTransit }) => {
  const { distributionCentersMap, directDcGroupedByCityMap } = useDistributionCentersMap()
  const { cityMap } = useDarkstoreCitiesMap()
  const getDistributorName = useGetDistributorName()
  const { t, I18n } = useI18nProvider('entities.PriceList.useDcCitiesTreeBackbone')
  const { t: tTreeItem } = useI18nProvider('entities.PriceList.TreeItem')

  const getCityName = useCallback((cityId: string) => cityMap?.[cityId]?.name ?? '', [cityMap])

  const getSmktChildren = useCallback(
    (dcId: string, cityIds: string[]) =>
      distributionCentersMap?.[dcId]?.targetCityIds.map((id) => {
        const isCityExcluded = readonly && !cityIds.includes(id)

        return {
          id: `${id}_${dcId}`,
          title: (
            <TreeItem isSecondary={isCityExcluded} subText={isCityExcluded ? tTreeItem('excludedCity') : undefined}>
              {getCityName(id)}
            </TreeItem>
          ),
        }
      }) ?? [],
    [distributionCentersMap, getCityName, readonly, tTreeItem],
  )

  const getDcCityChildren = useCallback(
    (distributionCenters: DistributionCenterType[], expandSingleDc = true) => {
      if (distributionCenters.length === 1 && expandSingleDc && distributionCenters[0]) {
        const { id: dcId, distributorCode, targetCityIds } = distributionCenters[0]

        return distributorCode === SrmDistributorCode.MM
          ? [{ id: `${dcId}_children`, title: t('mmGeoCoverage') }]
          : getSmktChildren(dcId, targetCityIds)
      }

      return distributionCenters.map(({ id, distributorCode, targetCityIds }) => ({
        id,
        title: <DistributionCenterCityName cityName={getDistributorName(distributorCode)} isTransit={false} />,
        children:
          distributorCode === SrmDistributorCode.MM
            ? [{ id: `${id}_children`, title: t('mmGeoCoverage') }]
            : getSmktChildren(id, targetCityIds),
      }))
    },
    [getDistributorName, getSmktChildren, t],
  )

  const getDistributors = useCallback(
    (items: DistributionCenterType[], dcCityId: string) => {
      if (!readonly || isTransit || items.length === directDcGroupedByCityMap?.[dcCityId]?.length) {
        return items.map(({ distributorCode }) => ({ code: distributorCode }))
      }

      const itemsMap = items.reduce<Partial<Record<string, DistributionCenterType>>>(
        (acc, item) => ({
          ...acc,
          [item.distributorCode]: item,
        }),
        {},
      )

      const smktDc = itemsMap[SrmDistributorCode.SMKT]
      const isMmDcSelected = !!itemsMap[SrmDistributorCode.MM]

      const isSmktDcPartiallyCovered =
        smktDc && smktDc.targetCityIds.length !== distributionCentersMap?.[smktDc.id]?.targetCityIds.length
      const isMmDcExcludedDueToIncompleteCoverage = !isMmDcSelected && isSmktDcPartiallyCovered

      if (isMmDcExcludedDueToIncompleteCoverage) {
        return [
          { code: SrmDistributorCode.SMKT },
          {
            code: SrmDistributorCode.MM,
            isDisabled: true,
            message: <I18n path="mmDcDisabledDueToIncompleteCoverage" />,
          },
        ]
      }

      return items.map(({ distributorCode }) => ({ code: distributorCode }))
    },
    [readonly, isTransit, directDcGroupedByCityMap, distributionCentersMap, I18n],
  )

  return useCallback(
    ({ distributionCenters, search }) => {
      const groupedDistributionCenters = _groupBy(distributionCenters, ({ cityId }) => cityId)
      const sortedCityIds = Object.keys(groupedDistributionCenters).sort((a, b) =>
        getCityName(a) > getCityName(b) ? 1 : -1,
      )

      return sortedCityIds
        .filter((dcCityId) => {
          const cityName = getCityName(dcCityId).toLowerCase()
          const searchString = search?.toLowerCase()

          return (
            !searchString ||
            cityName.includes(searchString) ||
            directDcGroupedByCityMap?.[dcCityId]?.some(({ targetCityIds }) =>
              targetCityIds.some((targetCityId) => getCityName(targetCityId).toLowerCase().includes(searchString)),
            )
          )
        })
        .map((dcCityId) => {
          const items = _sortBy(groupedDistributionCenters[dcCityId], ({ distributorCode }) =>
            distributorCode === SrmDistributorCode.SMKT ? 0 : 1,
          )
          const distributors = getDistributors(items, dcCityId)
          const expandSingleDc = distributors.length === items.length

          return {
            id: transformDistributionCenterCityId.input({
              dcCityId,
            }),
            title: <DistributionCenterCityName cityName={getCityName(dcCityId)} isTransit={false} />,
            count: <DistributorBadges distributors={distributors} />,
            children: getDcCityChildren(items, expandSingleDc),
          }
        })
    },
    [directDcGroupedByCityMap, getCityName, getDistributors, getDcCityChildren],
  )
}
