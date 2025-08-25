import type { BadgePropsType } from '@ecom-web/react-backoffice-ui'

import { SrmContractStatus } from 'src/__generated__/globalTypes'

type BadgeStatusMapType = Record<string, BadgePropsType['type']>

export const BADGE_STATUS_MAP: BadgeStatusMapType = {
  [SrmContractStatus.EXPIRED]: 'inactive',
  [SrmContractStatus.CLOSED]: 'high-attention',
}
