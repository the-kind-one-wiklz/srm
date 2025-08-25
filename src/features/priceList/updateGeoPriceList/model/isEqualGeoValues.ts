import _xor from 'lodash/xor'

import type { GeoValueType } from 'src/entities/PriceList'

export const isEqualGeoValues = (defaultValues: GeoValueType, geoValues: GeoValueType): boolean =>
  !_xor(
    [...defaultValues.cities, ...defaultValues.darkstores, ...defaultValues.distributionCenters],
    [...geoValues.cities, ...geoValues.darkstores, ...geoValues.distributionCenters],
  ).length
