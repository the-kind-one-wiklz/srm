import { Badge } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { SrmUserStatusCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { BADGE_STATUS_MAP, I18N_ROOT_KEY } from '../../config/consts'

interface UserStatusBadgePropsType {
  status: SrmUserStatusCode
}

export const UserStatusBadge: FC<UserStatusBadgePropsType> = ({ status }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UserStatusBadge`)

  return <Badge type={BADGE_STATUS_MAP[status]}>{t(status)}</Badge>
}
