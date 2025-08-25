import {
  Badge,
  type CheckboxPropsType,
  EmptyState,
  GappedFlex,
  Loader,
  SearchInput,
  Tree,
  type TreeDataItemType,
  type TreeStateChangeHandlerType,
} from '@ecom-web/react-backoffice-ui'
import _uniq from 'lodash/uniq'
import _without from 'lodash/without'
import { type FC, useCallback, useMemo, useState } from 'react'

import { SrmWarehouse } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'

import { getCheckboxTreeState } from '../../lib/getCheckboxTreeState'
import { getDarkstoresTreeData } from '../../model/getDarkstoresTreeData'
import { transformWarehousesGroupId } from '../../model/transformWarehousesGroupId'
import type { GeoValueType } from '../GeoFormField'
import { SelectAllCheckbox } from '../SelectAllCheckbox/SelectAllCheckbox'
import { TreeItem } from '../TreeItem/TreeItem'

import styles from './GeoSelectDarkstores.scss'

interface TreeInfoType {
  data: TreeDataItemType[]
  selectAllTheme: CheckboxPropsType['theme']
  selectAllChecked: boolean
}

type TreeStateType = Record<string, string[]>

type ChangeDarkstoresType = (changedCities: TreeStateType) => void

interface GeoSelectDarkstoresPropsType {
  value: GeoValueType
  onChange?(value: GeoValueType): void
  isDisabled?: boolean
  readonly?: boolean
}

export const GeoSelectDarkstores: FC<GeoSelectDarkstoresPropsType> = ({
  value,
  onChange,
  isDisabled,
  readonly = false,
}) => {
  const { t } = useI18nProvider('entities.PriceList.GeoSelectDarkstores')

  const { cities = [], darkstores = [], darkstoreMap, isLoading, cityMap } = useDarkstoreCitiesMap()

  const cityIds = useMemo(() => cities.map(({ id }) => id), [cities])
  const [search, setSearch] = useState('')

  const darkstoresCountMap = useMemo(() => {
    return Object.values(darkstoreMap ?? {}).reduce<Record<string, Record<string, number>>>(
      (countMap, { warehouseType, cityId }) => {
        if (!countMap[cityId]) {
          countMap[cityId] = {}
        }
        if (!countMap[cityId][warehouseType]) {
          countMap[cityId][warehouseType] = 0
        }
        countMap[cityId][warehouseType]++
        return countMap
      },
      {},
    )
  }, [darkstoreMap])

  const treeData = useMemo(() => getDarkstoresTreeData({ cities, darkstores }), [cities, darkstores])

  const getCityItemDarkstoreIds = useCallback(
    (cityItem: TreeDataItemType) =>
      cityItem.children?.reduce<string[]>(
        (acc, group) => [...acc, ...(group.children?.map(({ id }) => id) ?? [])],
        [],
      ) ?? [],
    [],
  )

  const treeState = useMemo<TreeStateType>(() => {
    return treeData.reduce<TreeStateType>((result, city) => {
      const darkstores = getCityItemDarkstoreIds(city)

      result[city.id] = value.cities.includes(city.id)
        ? darkstores
        : darkstores.filter((darkstoreId) => value.darkstores.includes(darkstoreId))

      return result
    }, {})
  }, [getCityItemDarkstoreIds, treeData, value.cities, value.darkstores])

  const filteredTreeData = useMemo(() => {
    const lowerSearch = search.toLowerCase()

    const filteredDarkstores = search
      ? darkstores.filter(({ id, name, city }) =>
          [id, name, cityMap?.[city.id]?.name ?? ''].some((value) => value.toLowerCase().includes(lowerSearch)),
        )
      : darkstores

    return getDarkstoresTreeData({ cities, darkstores: filteredDarkstores })
  }, [search, darkstores, cities, cityMap])

  const { data, selectAllChecked, selectAllTheme } = useMemo<TreeInfoType>(() => {
    let isSomeChecked = false
    let isEveryChecked = true
    const data: TreeDataItemType[] = []

    filteredTreeData.forEach((city) => {
      let isEveryCityChecked = true
      let isSomeCityChecked = false
      const activeDarkstoreIds = treeState[city.id]

      const filteredChildren: TreeDataItemType[] = []

      city.children?.forEach((group) => {
        const filteredDarkstores: TreeDataItemType[] = []

        let isEveryDarkstoreChecked = true
        let isSomeDarkstoreChecked = false

        group.children?.forEach((darkstore) => {
          const isCheck = activeDarkstoreIds?.includes(darkstore.id) ?? false

          if (!isCheck) {
            isEveryDarkstoreChecked = false
            isEveryCityChecked = false
            isEveryChecked = false
          } else {
            isSomeDarkstoreChecked = true
            isSomeCityChecked = true
            isSomeChecked = true
          }

          const state = getCheckboxTreeState({ isEveryChecked: isCheck })

          if (readonly && state === 'off') {
            return
          }

          filteredDarkstores.push({
            ...darkstore,
            title: <TreeItem>{darkstore.title}</TreeItem>,
            count: <Badge>{t(`warehouseBadge.${darkstore.warehouseType}`)}</Badge>,
            state: readonly ? undefined : state,
            isDisabled,
          })
        })

        if (!filteredDarkstores.length) {
          return
        }

        const count = readonly
          ? t('warehouseGroupCount', {
              selectedCount: filteredDarkstores.length,
              count: darkstoresCountMap[city.id]?.[group.warehouseType] ?? 0,
            })
          : filteredDarkstores.length

        filteredChildren.push({
          ...group,
          title: t(`warehouseGroups.${group.warehouseType}`),
          children: filteredDarkstores,
          count,
          state: readonly
            ? undefined
            : getCheckboxTreeState({
                isSomeChecked: isSomeDarkstoreChecked,
                isEveryChecked: isEveryDarkstoreChecked,
              }),
          isDisabled,
        })
      })

      const state = getCheckboxTreeState({ isSomeChecked: isSomeCityChecked, isEveryChecked: isEveryCityChecked })

      if (readonly && state === 'off') {
        return
      }

      const darkstoresCount = filteredChildren.reduce((acc, { children }) => acc + (children?.length ?? 0), 0)
      const count = readonly
        ? t('count', {
            selectedCount: darkstoresCount,
            count: cityMap?.[city.id]?.darkstoreIds.length ?? 0,
          })
        : darkstoresCount

      data.push({
        ...city,
        title: <TreeItem>{city.title}</TreeItem>,
        count,
        state: readonly ? undefined : state,
        children: filteredChildren,
        isDisabled,
      })
    })

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    return { data, selectAllChecked: isSomeChecked, selectAllTheme: isEveryChecked ? undefined : 'half' }
  }, [filteredTreeData, treeState, readonly, t, cityMap, isDisabled, darkstoresCountMap])

  const changeDarkstores = useCallback<ChangeDarkstoresType>(
    (changedCities) => {
      let valueCities = [...value.cities]
      let valueDarkstores = [...value.darkstores]

      Object.keys(changedCities).forEach((changedCityId) => {
        const nextActiveDarkstores = changedCities[changedCityId] ?? []
        const allCityDarkstores = cityMap?.[changedCityId]?.darkstoreIds ?? []

        valueDarkstores = _without(valueDarkstores, ...allCityDarkstores)

        if (allCityDarkstores.length === nextActiveDarkstores.length) {
          valueCities = _uniq([...valueCities, changedCityId])

          return
        }

        valueCities = _without(valueCities, changedCityId)
        valueDarkstores = _uniq([...valueDarkstores, ...nextActiveDarkstores])
      })

      onChange?.({ cities: valueCities, darkstores: valueDarkstores, distributionCenters: [] })
    },
    [onChange, cityMap, value],
  )

  const handleStateChange = useCallback<TreeStateChangeHandlerType>(
    ({ id, state }) => {
      if (cityIds.includes(id)) {
        // Кликнули по городу
        const treeItem = filteredTreeData.find(({ id: idItem }) => idItem === id)
        const treeItemDarkstoreIds = treeItem ? getCityItemDarkstoreIds(treeItem) : []

        if (state === 'on') {
          return changeDarkstores({ [id]: _uniq([...(treeState[id] ?? []), ...treeItemDarkstoreIds]) })
        }

        return changeDarkstores({ [id]: _without(treeState[id], ...treeItemDarkstoreIds) })
      }

      if (Object.values(SrmWarehouse).some((type) => id.startsWith(type))) {
        // кликнули по группе складов
        const { cityId } = transformWarehousesGroupId.output(id)
        const cityItem = filteredTreeData.find(({ id }) => id === cityId)
        const groupItem = cityItem?.children?.find(({ id: groupId }) => groupId === id)

        if (!groupItem) {
          throw new Error('Ошибка в структуре данных')
        }

        const treeItemDarkstoreIds = groupItem.children?.map(({ id }) => id) ?? []

        if (state === 'on') {
          return changeDarkstores({ [cityId]: _uniq([...(treeState[cityId] ?? []), ...treeItemDarkstoreIds]) })
        }

        return changeDarkstores({ [cityId]: _without(treeState[cityId], ...treeItemDarkstoreIds) })
      }

      const cityId = darkstoreMap?.[id]?.cityId

      if (!cityId) {
        throw new Error('Ошибка в структуре данных')
      }

      if (state === 'on') {
        return changeDarkstores({ [cityId]: [...(treeState[cityId] ?? []), id] })
      }

      changeDarkstores({ [cityId]: _without(treeState[cityId], id) })
    },
    [cityIds, darkstoreMap, changeDarkstores, treeState, filteredTreeData, getCityItemDarkstoreIds],
  )

  const handleSelectAllChange = useCallback(() => {
    if (selectAllChecked) {
      changeDarkstores(
        filteredTreeData.reduce<TreeStateType>((result, city) => {
          const currentDarkstoreIds = getCityItemDarkstoreIds(city)
          result[city.id] = _without(treeState[city.id], ...currentDarkstoreIds)
          return result
        }, {}),
      )

      return
    }

    changeDarkstores(
      filteredTreeData.reduce<TreeStateType>((result, city) => {
        const currentDarkstoreIds = getCityItemDarkstoreIds(city)
        result[city.id] = _uniq([...(treeState[city.id] ?? []), ...currentDarkstoreIds])
        return result
      }, {}),
    )
  }, [selectAllChecked, changeDarkstores, filteredTreeData, getCityItemDarkstoreIds, treeState])

  if (isLoading) {
    return <Loader />
  }

  return (
    <GappedFlex className={styles.SelectDarkstores} flexDirection="column">
      <SearchInput isMinLengthIgnored placeholder={t('searchPlaceholder')} value={search} onChange={setSearch} />
      {data.length ? (
        <div className={styles.Tree}>
          {!readonly && (
            <SelectAllCheckbox
              checked={selectAllChecked}
              disabled={isDisabled}
              theme={selectAllTheme}
              onChange={handleSelectAllChange}
            />
          )}
          <div>
            <Tree data={data} onStateChange={handleStateChange} />
          </div>
        </div>
      ) : (
        <EmptyState description={t('searchEmptyDescription')} title={t('searchEmptyTitle')} />
      )}
    </GappedFlex>
  )
}
