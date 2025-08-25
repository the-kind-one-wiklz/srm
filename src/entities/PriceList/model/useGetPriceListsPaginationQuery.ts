import { generateUsePaginationQuery } from 'src/shared/lib/generateUsePaginationQuery'

import type { PriceListFragment } from '../api/fragmentPriceList/__generated__/fragmentPriceList'
import {
  GetPriceListsDocument,
  type GetPriceListsQuery,
  type GetPriceListsQueryVariables,
} from '../api/getPriceLists/__generated__/getPriceLists'

export const useGetPriceListsPaginationQuery = generateUsePaginationQuery<
  GetPriceListsQuery,
  GetPriceListsQueryVariables,
  PriceListFragment
>({ name: 'srmPriceLists', query: GetPriceListsDocument })
