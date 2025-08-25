import { Layout, Main, ModalProvider, NotFoundContextProvider } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { SrmOperationCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { Permission } from 'src/shared/ui/Permission'
import { useUserInfo } from 'src/shared/ui/UserInfoContext'

import { useAppConfig } from '../lib/useAppConfig'

import { DownloadTasksProvider } from './DownloadTasksProvider'
import { LayoutContent } from './LayoutContent'
import { MenuContent } from './MenuContent/MenuContent'

export const Root: FC = () => {
  const appConfig = useAppConfig()
  const { t: tUserRoleCodeMap } = useI18nProvider('entities.User.UserRoleCodeMap')

  const user = useUserInfo()
  const userName = `${user.firstName} ${user.lastName}`
  const userRole = tUserRoleCodeMap(user.roleCode).toUpperCase()

  return (
    <Permission showGuard operation={SrmOperationCode.BASE_PERMISSIONS}>
      <Main appConfig={appConfig}>
        <NotFoundContextProvider>
          <ModalProvider>
            <DownloadTasksProvider>
              <Layout asideChildren={<MenuContent />} userInfo={userRole} userName={userName}>
                <LayoutContent />
              </Layout>
            </DownloadTasksProvider>
          </ModalProvider>
        </NotFoundContextProvider>
      </Main>
    </Permission>
  )
}
