interface ItemInfoType {
  dcCityId: string
  transitByDcCityId?: string
}

interface TransformDistributionCenterCityIdType {
  input(params: ItemInfoType): string
  output(id: string): ItemInfoType
}

const separator = '_'

export const transformDistributionCenterCityId: TransformDistributionCenterCityIdType = {
  input: ({ dcCityId, transitByDcCityId }) => `${dcCityId}${separator}${transitByDcCityId ?? ''}`,
  output: (id) => {
    const items = id.split(separator)

    return {
      dcCityId: items[0] ?? '',
      transitByDcCityId: items[1] || undefined,
    }
  },
}
