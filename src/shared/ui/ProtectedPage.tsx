import { Page } from '@ecom-web/react-backoffice-ui'
import type { FC, PropsWithChildren } from 'react'

import type { SrmOperationCode } from 'src/__generated__/globalTypes'

import { Permission } from './Permission'

interface ProtectedPagePropsType {
  operation: SrmOperationCode
}

export const ProtectedPage: FC<PropsWithChildren<ProtectedPagePropsType>> = ({ operation, children }) => (
  <Permission showGuard operation={operation}>
    <Page>{children}</Page>
  </Permission>
)
