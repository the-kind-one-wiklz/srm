import type { PriceListFragment } from '../api/fragmentPriceList/__generated__/fragmentPriceList'

type CheckIsPriceListGeoEmptyType = (priceListGeo: PriceListFragment['priceListsGeo']) => boolean

export const checkIsPriceListGeoEmpty: CheckIsPriceListGeoEmptyType = ({ cities, darkstores, distributionCenters }) =>
  cities.length === 0 && darkstores.length === 0 && distributionCenters.length === 0
