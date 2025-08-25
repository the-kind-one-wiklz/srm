import { AuthProvider, useAuthIdmMethods } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { APP_ENVS } from 'src/shared/config/envs'

import { Providers } from './Providers'

const iframeUrl = APP_ENVS.authUrl
const clientId = APP_ENVS.clientId

export const App: FC = () => {
  if (!iframeUrl) {
    throw new Error('Переменная WEB_APP_AUTH_URL должна быть определена')
  }

  const authMethods = useAuthIdmMethods({ iframeUrl, clientId })

  return (
    <AuthProvider authMethods={authMethods}>
      <Providers />
    </AuthProvider>
  )
}
