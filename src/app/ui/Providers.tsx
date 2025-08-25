import { EventNotifier, SentryProvider, Toaster, toast, useAuthContext } from '@ecom-web/react-backoffice-ui'
import { GqlProvider, type GqlProviderPropsType } from '@ecom-web/react-gql'
import { type FC, useCallback, useEffect } from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'

import { APP_ENVS } from 'src/shared/config/envs'
import { UserInfoProvider } from 'src/shared/ui/UserInfoContext'

import { EXCLUDED_ERROR_CODES_ON_USER_NOTIFY, GQL_IN_MEMORY_CACHE_CONFIG } from '../config/consts'

import { AppRouter } from './AppRouter'

const router = createBrowserRouter([{ path: '*', element: <AppRouter /> }])

EventNotifier.setProvider(
  new SentryProvider({
    enabled: APP_ENVS.nodeEnv === 'production' && Boolean(APP_ENVS.sentryDSN),
    dsn: APP_ENVS.sentryDSN,
    release: APP_ENVS.appVersion,
    integrations: [],
    environment: APP_ENVS.environment,
    attachStacktrace: true,
  }),
)

export const Providers: FC = () => {
  const { getToken, refreshToken } = useAuthContext()

  const handleGraphqlOnError: GqlProviderPropsType['graphqlOnError'] = useCallback((message) => {
    toast.error(message)
  }, [])

  useEffect(() => {
    if (APP_ENVS.nodeEnv === 'production') {
      console.log('App version', APP_ENVS.appVersion)
    }
  }, [])

  return (
    <GqlProvider
      apolloDevTools={APP_ENVS.apolloDevTools === 'true'}
      appName={APP_ENVS.appName ?? ''}
      appVersion={APP_ENVS.appVersion ?? ''}
      excludedErrorCodesOnUserNotify={EXCLUDED_ERROR_CODES_ON_USER_NOTIFY}
      getToken={getToken}
      graphqlOnError={handleGraphqlOnError}
      graphqlUri={APP_ENVS.graphQLUrl ?? ''}
      inMemoryCacheConfig={GQL_IN_MEMORY_CACHE_CONFIG}
      refreshToken={refreshToken}
    >
      <UserInfoProvider>
        <RouterProvider router={router} />
      </UserInfoProvider>
      <Toaster />
    </GqlProvider>
  )
}
