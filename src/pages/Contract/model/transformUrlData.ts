import { getArrayOrUndefined } from 'src/shared/lib/getArrayOrUndefined'
import { transformUrlParams } from 'src/shared/lib/transformUrlParams'
import type { PriceListsTableFilterType } from 'src/widgets/PriceListsTable'

interface TransformUrlDataType {
  input: (urlData: URLSearchParams) => PriceListsTableFilterType
  output: (filterData: PriceListsTableFilterType) => Record<string, string>
}

export const transformUrlData: TransformUrlDataType = {
  input: (urlData) => {
    const urlParams = transformUrlParams.input(urlData)

    return {
      searchQuery: urlParams.searchQuery?.toString(),
      priceListTypes: getArrayOrUndefined(urlParams.priceListTypes),
      priceListStatuses: getArrayOrUndefined(urlParams.priceListStatuses),
      deliverySchemaCodes: getArrayOrUndefined(urlParams.deliverySchemaCodes),
      cities: getArrayOrUndefined(urlParams.cities),
      productCategories: getArrayOrUndefined(urlParams.productCategories),
      productIds: getArrayOrUndefined(urlParams.productIds),
      authors: getArrayOrUndefined(urlParams.authors),
      warningCodes: getArrayOrUndefined(urlParams.warningCodes),
      isMpsh: urlParams.isMpsh === 'true' ? true : undefined,
    }
  },
  output: (filterData) => transformUrlParams.output(filterData),
}
