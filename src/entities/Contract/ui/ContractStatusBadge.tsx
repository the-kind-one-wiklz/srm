import { Badge } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { SrmContractStatus } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { BADGE_STATUS_MAP } from '../config/badgeStatusMap'

interface ContractStatusBadgePropsType {
  status: SrmContractStatus
}

export const ContractStatusBadge: FC<ContractStatusBadgePropsType> = ({ status }) => {
  const { t } = useI18nProvider('entities.Contract.ContractStatusBadge')

  return <Badge type={BADGE_STATUS_MAP[status]}>{t(status)}</Badge>
}
