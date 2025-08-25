import { generateUsePaginationQuery } from 'src/shared/lib/generateUsePaginationQuery'

import {
  GetPriceListIntersectionsDocument,
  type GetPriceListIntersectionsQuery,
  type GetPriceListIntersectionsQueryVariables,
  type PriceListIntersectionFragment,
} from '../api/getPriceListIntersections'

export const useGetPriceListIntersectionsPaginationQuery = generateUsePaginationQuery<
  GetPriceListIntersectionsQuery,
  GetPriceListIntersectionsQueryVariables,
  PriceListIntersectionFragment
>({ name: 'srmPriceListIntersections', query: GetPriceListIntersectionsDocument })
