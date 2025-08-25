import { Guard } from '@ecom-web/react-backoffice-ui'
import type { FC, PropsWithChildren } from 'react'

import { type UsePermissionParamsType, usePermission } from '../lib/usePermission/usePermission'

interface PermissionPropsType extends UsePermissionParamsType {
  showGuard?: boolean
}

export const Permission: FC<PropsWithChildren<PermissionPropsType>> = ({ children, showGuard, ...props }) => {
  const hasPermission = usePermission(props)

  if (!hasPermission) {
    return showGuard ? <Guard /> : null
  }

  return <>{children}</>
}
