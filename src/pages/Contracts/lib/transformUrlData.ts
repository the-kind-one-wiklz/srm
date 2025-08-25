import { getArrayOrUndefined } from 'src/shared/lib/getArrayOrUndefined'
import { transformUrlParams } from 'src/shared/lib/transformUrlParams'

import type { FilterType } from '../config/types'

interface TransformUrlDataType {
  input: (urlData: URLSearchParams) => FilterType
  output: (filterData: FilterType) => Record<string, string>
}

export const transformUrlData: TransformUrlDataType = {
  input: (urlData) => {
    const urlParams = transformUrlParams.input(urlData)

    return {
      searchQuery: urlParams.searchQuery?.toString(),
      supplierIds: getArrayOrUndefined(urlParams.supplierIds),
      cityIds: getArrayOrUndefined(urlParams.cityIds),
      productCategoryIds: getArrayOrUndefined(urlParams.productCategoryIds),
    }
  },
  output: (filterData) => transformUrlParams.output(filterData),
}
