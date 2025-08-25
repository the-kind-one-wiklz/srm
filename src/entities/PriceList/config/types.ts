import type { SrmErrorCode } from 'src/__generated__/globalTypes'

export type UpdatePriceListGeoErrorType =
  | {
      code: SrmErrorCode.PRICE_LISTS_WITHOUT_GEO
      explain: {
        price_lists_names?: string[]
      }
    }
  | {
      code: SrmErrorCode.PRICE_LISTS_GEO_INTERSECTS_BETWEEN_THEMSELVES
      explain: {
        price_lists_names?: string[]
        conflicted_darkstores_ids?: string[]
        conflicted_cities_ids?: string[]
      }
    }
  | {
      code: SrmErrorCode.PRICE_LISTS_GEO_INTERSECTS_WITH_EXISTING_GEO
      explain: {
        price_list_name?: string
        existing_price_list_name?: string
        conflicted_darkstores_ids?: string[]
        conflicted_cities_ids?: string[]
      }
    }
