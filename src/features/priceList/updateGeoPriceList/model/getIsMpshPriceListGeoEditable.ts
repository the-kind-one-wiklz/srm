import { SrmDeliverySchemaCode } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'

type GetIsMpshPriceListGeoEditableType = (priceListGeo: PriceListFragment['priceListsGeo']) => boolean

export const getIsMpshPriceListGeoEditable: GetIsMpshPriceListGeoEditableType = (priceListGeo) => {
  if (priceListGeo.deliverySchemaCode !== SrmDeliverySchemaCode.DISTRIBUTION_CENTER) {
    return false
  }
  return priceListGeo.distributionCenters.some(({ dc, transitByDc }) => !transitByDc && dc.supportsTransit)
}
