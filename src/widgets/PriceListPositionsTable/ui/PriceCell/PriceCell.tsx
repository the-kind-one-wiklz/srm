import type { FC } from 'react'

import type { PriceListFragment } from 'src/entities/PriceList'
import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'

import { PromoPriceCell } from './PromoPriceCell'
import { RegularPriceCell } from './RegularPriceCell'

interface PriceCellPropsType {
  isPromoImport: boolean
  isWarningsVisible: boolean
  prices: PriceListPositionFragment['prices']
  priceListsGeo: PriceListFragment['priceListsGeo']
}

export const PriceCell: FC<PriceCellPropsType> = ({ isPromoImport, isWarningsVisible, prices, priceListsGeo }) => {
  return isPromoImport ? (
    <PromoPriceCell isWarningsVisible={isWarningsVisible} prices={prices} />
  ) : (
    <RegularPriceCell
      isWarningsVisible={isWarningsVisible}
      priceListPositionId={prices[0]?.priceListPositionId ?? ''}
      priceListsGeo={priceListsGeo}
      prices={prices}
    />
  )
}
