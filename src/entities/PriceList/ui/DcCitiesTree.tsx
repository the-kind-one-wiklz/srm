import { Loader, Tree, type TreeStateChangeHandlerType } from '@ecom-web/react-backoffice-ui'
import classNames from 'classnames'
import _uniq from 'lodash/uniq'
import _without from 'lodash/without'
import { type ChangeEventHandler, type FC, useCallback, useMemo } from 'react'

import type { DistributionCenterType } from 'src/shared/model/useDistributionCentersMap'

import { useDcCitiesTreeData } from '../lib/useDcCitiesTreeData'

import type { GeoValueType } from './GeoFormField'
import { SelectAllCheckbox } from './SelectAllCheckbox/SelectAllCheckbox'

interface DcCitiesTreePropsType {
  search: string
  value: GeoValueType
  readonly?: boolean
  isMpsh?: boolean
  distributionCenters?: DistributionCenterType[]
  className?: string
  onChange?(value: GeoValueType): void
  renderEmptyState(): JSX.Element
}

export const DcCitiesTree: FC<DcCitiesTreePropsType> = ({
  search,
  value,
  readonly,
  isMpsh,
  distributionCenters,
  className,
  onChange,
  renderEmptyState,
}) => {
  const { isLoading, treeData } = useDcCitiesTreeData({
    value,
    readonly,
    search,
    distributionCenters,
    isMpsh,
  })
  const isSelectAllVisible = !readonly && !isMpsh

  const directCitiesState = useMemo<{ selected: number; all: number }>(() => {
    if (!value.distributionCenters.length) {
      return { selected: 0, all: treeData.length }
    }

    const selected = value.distributionCenters
    const checkedItems = treeData.filter(({ id }) => selected.includes(id))

    return { selected: checkedItems.length, all: treeData.length }
  }, [treeData, value])

  const handleChange = useCallback<TreeStateChangeHandlerType>(
    ({ id, state }) => {
      const distributionCenters =
        state === 'on' ? _uniq([...value.distributionCenters, id]) : _without(value.distributionCenters, id)

      onChange?.({ cities: [], darkstores: [], distributionCenters })
    },
    [value.distributionCenters, onChange],
  )

  const handleChangeSelectAll = useCallback<ChangeEventHandler<HTMLInputElement>>(() => {
    const ids = treeData.reduce<string[]>((acc, { id, isDisabled }) => {
      if (!isDisabled) {
        acc.push(id)
      }
      return acc
    }, [])

    const distributionCenters = !directCitiesState.selected
      ? _uniq([...value.distributionCenters, ...ids])
      : _without(value.distributionCenters, ...ids)

    onChange?.({ cities: [], darkstores: [], distributionCenters })
  }, [treeData, directCitiesState.selected, value.distributionCenters, onChange])

  const isSelectAllDisabled = useMemo(() => treeData.every(({ isDisabled }) => isDisabled), [treeData])

  if (isLoading) {
    return <Loader />
  }

  return treeData.length ? (
    <div className={classNames('over_scroll', className)}>
      {isSelectAllVisible && (
        <SelectAllCheckbox
          checked={Boolean(directCitiesState.selected)}
          disabled={isSelectAllDisabled}
          theme={
            directCitiesState.selected && directCitiesState.selected !== directCitiesState.all ? 'half' : undefined
          }
          onChange={handleChangeSelectAll}
        />
      )}
      <div>
        <Tree data={treeData} onStateChange={handleChange} />
      </div>
    </div>
  ) : (
    renderEmptyState()
  )
}
