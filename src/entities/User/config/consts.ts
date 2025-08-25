import type { BadgePropsType } from '@ecom-web/react-backoffice-ui'

import { SrmUserStatusCode } from 'src/__generated__/globalTypes'

export const I18N_ROOT_KEY = 'entities.User'

type BadgeStatusMapType = Record<SrmUserStatusCode, BadgePropsType['type']>

export const BADGE_STATUS_MAP: BadgeStatusMapType = {
  [SrmUserStatusCode.INACTIVE]: 'inactive',
  [SrmUserStatusCode.ACTIVE]: 'success',
}
