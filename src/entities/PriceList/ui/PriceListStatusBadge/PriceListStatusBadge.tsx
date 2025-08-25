import { Badge } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { SrmPriceListStatus } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { BADGE_STATUS_MAP } from '../../config/consts'

export interface PriceListStatusBadgePropsType {
  status: SrmPriceListStatus
}

export const PriceListStatusBadge: FC<PriceListStatusBadgePropsType> = ({ status }) => {
  const { t } = useI18nProvider('entities.PriceList.PriceListStatusMap')

  return <Badge type={BADGE_STATUS_MAP[status]}>{t(status)}</Badge>
}
