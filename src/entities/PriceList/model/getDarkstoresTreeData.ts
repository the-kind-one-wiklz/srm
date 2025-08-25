import { SrmWarehouse } from 'src/__generated__/globalTypes'
import type { GetCitiesFragment } from 'src/shared/api/getCities/__generated__/getCities'
import type { DarkstoreFragment } from 'src/shared/api/getDarkstores/__generated__/getDarkstores'

import { transformWarehousesGroupId } from './transformWarehousesGroupId'

interface TreeItemWithWarehouseType extends TreeItemType {
  children?: TreeItemWithWarehouseType[]
  warehouseType: SrmWarehouse
}

type GroupedByWarehouseTypeMapType = Partial<Record<SrmWarehouse, TreeItemWithWarehouseType[]>>

interface TreeItemType {
  id: string
  title: string
  children?: TreeItemWithWarehouseType[]
}

type GetDarkstoresTreeDataType = (params: {
  cities: GetCitiesFragment[]
  darkstores: DarkstoreFragment[]
}) => TreeItemType[]

export const getDarkstoresTreeData: GetDarkstoresTreeDataType = ({ cities, darkstores }) => {
  const darkstoresMap: Record<string, TreeItemWithWarehouseType[]> = {}

  darkstores.forEach(({ city: { id: cityId }, id, name, warehouseType }) => {
    if (!darkstoresMap[cityId]) {
      darkstoresMap[cityId] = []
    }

    darkstoresMap[cityId].push({
      id,
      title: name,
      warehouseType,
    })
  })

  return cities.reduce<TreeItemType[]>((result, { id: cityId, name: cityName }) => {
    if (darkstoresMap[cityId]) {
      const groupedByWarehouseType = darkstoresMap[cityId].reduce<GroupedByWarehouseTypeMapType>((acc, darkstore) => {
        if (!acc[darkstore.warehouseType]) {
          acc[darkstore.warehouseType] = []
        }

        acc[darkstore.warehouseType]?.push(darkstore)

        return acc
      }, {})

      const warehouseTypes = [SrmWarehouse.DARKSTORE, SrmWarehouse.HUB_MEGAVYGODA, SrmWarehouse.HUB].filter(
        (warehouseType) => !!groupedByWarehouseType[warehouseType],
      )

      const children = warehouseTypes.map((warehouseType) => ({
        id: transformWarehousesGroupId.input(cityId, warehouseType),
        title: warehouseType,
        warehouseType,
        children: groupedByWarehouseType[warehouseType],
      }))

      result.push({
        id: cityId,
        title: cityName,
        children,
      })
    }

    return result
  }, [])
}
