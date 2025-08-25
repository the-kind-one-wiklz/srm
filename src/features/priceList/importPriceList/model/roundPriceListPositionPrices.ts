import _round from 'lodash/round'

import { ROUND_PRICE_PRECISION } from '../config/consts'
import type { FormType } from '../config/types'

type RoundPriceListPositionPricesType = (values: FormType['priceListPositions']) => FormType['priceListPositions']

export const roundPriceListPositionPrices: RoundPriceListPositionPricesType = (values) =>
  values.map((position) => ({
    ...position,
    price: _round(position.price, ROUND_PRICE_PRECISION),
  }))
