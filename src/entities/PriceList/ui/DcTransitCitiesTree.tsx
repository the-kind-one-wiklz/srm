import { Loader, Tree, type TreeStateChangeHandlerType } from '@ecom-web/react-backoffice-ui'
import classNames from 'classnames'
import _uniq from 'lodash/uniq'
import _without from 'lodash/without'
import { type FC, useCallback } from 'react'

import { type DistributionCenterType, useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'

import { useDcTransitCitiesTreeData } from '../lib/useDcTransitCitiesTreeData'

import type { GeoValueType } from './GeoFormField'

interface DcTransitCitiesTreePropsType {
  search: string
  value: GeoValueType
  readonly?: boolean
  distributionCenters?: Record<string, DistributionCenterType[]>
  isMpsh?: boolean
  className?: string
  onChange?(value: GeoValueType): void
  renderEmptyState(): JSX.Element
}

export const DcTransitCitiesTree: FC<DcTransitCitiesTreePropsType> = ({
  search,
  value,
  readonly,
  distributionCenters,
  isMpsh,
  className,
  onChange,
  renderEmptyState,
}) => {
  const { isLoading, treeData } = useDcTransitCitiesTreeData({
    value,
    readonly,
    search: search.toLowerCase(),
    distributionCenters,
    isMpsh,
  })
  const { transitDcGroupedByCityMap } = useDistributionCentersMap()

  const handleChange = useCallback<TreeStateChangeHandlerType>(
    ({ id, state }) => {
      const changedIds: string[] = []

      // выбрали РЦ транзит
      if (transitDcGroupedByCityMap?.[id]) {
        const treeItem = treeData.find(({ id: treeItemId }) => treeItemId === id)

        treeItem?.children?.forEach(({ id: treeItemId, isDisabled }) => {
          if (isDisabled) {
            return
          }
          changedIds.push(treeItemId)
        })
      } else {
        changedIds.push(id)
      }

      const distributionCenters =
        state === 'on'
          ? _uniq([...value.distributionCenters, ...changedIds])
          : _without(value.distributionCenters, ...changedIds)

      onChange?.({ cities: [], darkstores: [], distributionCenters })
    },
    [transitDcGroupedByCityMap, value.distributionCenters, onChange, treeData],
  )

  if (isLoading) {
    return <Loader />
  }

  return treeData.length ? (
    <div className={classNames('over_scroll', className)}>
      <div>
        <Tree data={treeData} onStateChange={handleChange} />
      </div>
    </div>
  ) : (
    renderEmptyState()
  )
}
