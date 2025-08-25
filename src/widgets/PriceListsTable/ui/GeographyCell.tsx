import type { FC } from 'react'

import { SrmDeliverySchemaCode } from 'src/__generated__/globalTypes'
import { PriceListCitiesCell, type PriceListFragment } from 'src/entities/PriceList'

import { DcCitiesCell } from './DcCitiesCell'

interface GeographyCellPropsType {
  priceListGeo: PriceListFragment['priceListsGeo']
}

export const GeographyCell: FC<GeographyCellPropsType> = ({
  priceListGeo: { deliverySchemaCode, cities, darkstores, distributionCenters },
}) => {
  if (deliverySchemaCode === SrmDeliverySchemaCode.DISTRIBUTION_CENTER) {
    return <DcCitiesCell distributionCenters={distributionCenters} />
  }

  return (
    <PriceListCitiesCell
      isNewVersion
      cities={cities}
      darkstores={darkstores}
      deliverySchemaCode={deliverySchemaCode}
      distributionCenters={distributionCenters}
    />
  )
}
