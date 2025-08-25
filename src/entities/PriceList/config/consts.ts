import type { BadgePropsType } from '@ecom-web/react-backoffice-ui'

import { SrmPriceListStatus } from 'src/__generated__/globalTypes'

import type { GeoValueType } from '../ui/GeoFormField'

export const ACTIVE_PRICE_LIST_PARAM_NAME = 'activePriceListId'

export const BADGE_STATUS_MAP: Record<SrmPriceListStatus, BadgePropsType['type']> = {
  [SrmPriceListStatus.INACTIVE]: 'inactive',
  [SrmPriceListStatus.CANCELED]: 'inactive',
  [SrmPriceListStatus.ACTIVE]: 'success',
  [SrmPriceListStatus.EXPIRED]: 'high-attention',
  [SrmPriceListStatus.PLANNED]: undefined,
  [SrmPriceListStatus.AWAITING_APPROVAL]: undefined,
}

export const GEO_FORM_FIELD_DEFAULT_VALUE: GeoValueType = { cities: [], darkstores: [], distributionCenters: [] }
