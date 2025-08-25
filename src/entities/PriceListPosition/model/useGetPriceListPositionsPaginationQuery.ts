import { generateUsePaginationQuery } from 'src/shared/lib/generateUsePaginationQuery'

import type { PriceListPositionFragment } from '../api/fragmentPriceListPosition/__generated__/fragmentPriceListPosition'
import {
  GetPriceListPositionsDocument,
  type GetPriceListPositionsQuery,
  type GetPriceListPositionsQueryVariables,
} from '../api/getPriceListPositions/__generated__/getPriceListPositions'

export const useGetPriceListPositionsPaginationQuery = generateUsePaginationQuery<
  GetPriceListPositionsQuery,
  GetPriceListPositionsQueryVariables,
  PriceListPositionFragment
>({ name: 'priceListPositions', query: GetPriceListPositionsDocument })
