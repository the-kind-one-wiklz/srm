import type { AppConfigType } from '@ecom-web/react-backoffice-ui'
import { useMemo } from 'react'
import { matchPath, useLocation } from 'react-router-dom'

import { SrmOperationCode } from 'src/__generated__/globalTypes'
import { DEFAULT_ROUTE as CONTRACT_DEFAULT_ROUTE } from 'src/pages/Contract'
import { DEFAULT_ROUTE as CONTRACTS_DEFAULT_ROUTE } from 'src/pages/Contracts'
import { DEFAULT_ROUTE as SUPPLIERS_DEFAULT_ROUTE } from 'src/pages/Suppliers'
import { DEFAULT_ROUTE as USERS_DEFAULT_ROUTE } from 'src/pages/Users'
import { APP_ENVS } from 'src/shared/config/envs'
import { SRM_ROLES, type UserRole } from 'src/shared/config/roles'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'

export const useAppConfig = (): AppConfigType<UserRole> => {
  const { I18n, BaseI18n } = useI18nProvider('pages')
  const { pathname } = useLocation()
  const hasUserManagementPermission = usePermission({ operation: SrmOperationCode.USER_MANAGEMENT })

  const isContractsActive = useMemo(
    () =>
      Boolean(
        matchPath(`${CONTRACTS_DEFAULT_ROUTE}/*`, pathname) ?? matchPath(`${CONTRACT_DEFAULT_ROUTE}/*`, pathname),
      ),
    [pathname],
  )

  return {
    mainMenuSections: [
      {
        title: <BaseI18n path="app.prodman.title" />,
        links: [
          {
            title: <BaseI18n path="app.prodman.view" />,
            to: APP_ENVS.prodmanUrl ?? '',
            isSelfExternal: true,
          },
        ],
      },
      {
        title: <BaseI18n path="app.amatrix.title" />,
        links: [
          {
            title: <BaseI18n path="app.amatrix.view" />,
            to: APP_ENVS.amatrixUrl ?? '',
            isSelfExternal: true,
          },
          {
            title: <BaseI18n path="app.amatrix.changes" />,
            to: APP_ENVS.amatrixChangesUrl ?? '',
            isSelfExternal: true,
          },
        ],
      },
      {
        title: <BaseI18n path="app.srm.title" />,
        links: [
          {
            title: <I18n path="Suppliers.title" />,
            to: SUPPLIERS_DEFAULT_ROUTE,
            userRoles: SRM_ROLES,
          },
          {
            title: <I18n path="Contracts.title" />,
            to: CONTRACTS_DEFAULT_ROUTE,
            isActive: isContractsActive,
            userRoles: SRM_ROLES,
          },
          ...(hasUserManagementPermission
            ? [
                {
                  title: <I18n path="Users.title" />,
                  to: USERS_DEFAULT_ROUTE,
                  userRoles: SRM_ROLES,
                },
              ]
            : []),
        ],
      },
    ],
  }
}
