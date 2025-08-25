import { Badge, type BadgePropsType } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { SrmDistributorCode } from 'src/__generated__/globalTypes'

import { useGetDistributorName } from '../lib/getDistributorName'

interface DistributorBadgePropsType {
  code: SrmDistributorCode
  type?: BadgePropsType['type']
}

export const DistributorBadge: FC<DistributorBadgePropsType> = ({ code, type }) => {
  const getDistributorName = useGetDistributorName()

  return <Badge type={type}>{getDistributorName(code)}</Badge>
}
