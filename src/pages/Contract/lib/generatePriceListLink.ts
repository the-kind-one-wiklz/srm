import { createSearchParams, generatePath } from 'react-router-dom'

import { ACTIVE_PRICE_LIST_PARAM_NAME } from 'src/entities/PriceList'
import type { GeneratePriceListLinkType } from 'src/features/priceList/аctivatePriceList'

import { CONTRACT_PRICE_LISTS_ROUTE } from '../config/routes'

export const generatePriceListLink: GeneratePriceListLinkType = ({ id, contractId }) => ({
  pathname: generatePath(CONTRACT_PRICE_LISTS_ROUTE, {
    contractId,
    '*': null,
  }),
  search: createSearchParams({ [ACTIVE_PRICE_LIST_PARAM_NAME]: id }).toString(),
})
