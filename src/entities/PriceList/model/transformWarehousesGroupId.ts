import type { SrmWarehouse } from 'src/__generated__/globalTypes'

interface TransformWarehousesGroupIdType {
  input(cityId: string, warehouseType: SrmWarehouse): string
  output(id: string): {
    cityId: string
    warehouseType: SrmWarehouse
  }
}

const separator = '/'

export const transformWarehousesGroupId: TransformWarehousesGroupIdType = {
  input: (cityId, warehouseType) => {
    return `${warehouseType}${separator}${cityId}`
  },
  output: (id) => {
    const [warehouseType, cityId = ''] = id.split(separator)

    return {
      warehouseType: warehouseType as SrmWarehouse,
      cityId,
    }
  },
}
