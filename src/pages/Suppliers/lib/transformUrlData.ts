import { getArrayOrUndefined } from 'src/shared/lib/getArrayOrUndefined'
import { transformUrlParams } from 'src/shared/lib/transformUrlParams'

import type { FilterValueType } from '../config/types'

interface TransformUrlDataType {
  input: (urlData: URLSearchParams) => FilterValueType
  output: (filterData: FilterValueType) => Record<string, string>
}

export const transformUrlData: TransformUrlDataType = {
  input: (urlData) => {
    const urlParams = transformUrlParams.input(urlData)

    return {
      searchQuery: urlParams.searchQuery?.toString(),
      ids: getArrayOrUndefined(urlParams.ids),
      categoryManagerIds: getArrayOrUndefined(urlParams.categoryManagerIds),
      productCategoryIds: getArrayOrUndefined(urlParams.productCategoryIds),
    }
  },
  output: (filterData) => transformUrlParams.output(filterData),
}
