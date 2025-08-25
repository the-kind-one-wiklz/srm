import { PageContent, PageFilter, PageHeader, Text } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { SrmOperationCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ProtectedPage } from 'src/shared/ui/ProtectedPage'

import { ACTIVE_USER_PARAM_NAME, DEFAULT_FILTER_VALUE, I18N_ROOT_KEY } from '../config/consts'
import { transformUrlData } from '../model/transformUrlData'

import { UserAside } from './UserAside/UserAside'
import { UsersFilter, type UsersFilterOnChangeHandlerType } from './UsersFilter/UsersFilter'
import { UsersTable, type UsersTableOnUserClickHandlerType } from './UsersTable/UsersTable'

export const Users: FC = () => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const [urlParams, setUrlParams] = useSearchParams(transformUrlData.output(DEFAULT_FILTER_VALUE))

  const userId = urlParams.get(ACTIVE_USER_PARAM_NAME) ?? undefined
  const filter = useMemo(() => transformUrlData.input(urlParams), [urlParams])

  const handleChangeFilter = useCallback<UsersFilterOnChangeHandlerType>(
    (filterData) => {
      const params = transformUrlData.output(filterData)

      if (userId) {
        params[ACTIVE_USER_PARAM_NAME] = userId
      }

      setUrlParams(params, { replace: true })
    },
    [setUrlParams, userId],
  )

  const handleUserClick = useCallback<UsersTableOnUserClickHandlerType>(
    (userId) => {
      const newUrlParams = transformUrlData.output(filter)

      newUrlParams[ACTIVE_USER_PARAM_NAME] = userId

      setUrlParams(newUrlParams, { replace: true })
    },
    [setUrlParams, filter],
  )

  const handleResetUserId = useCallback(() => {
    setUrlParams(transformUrlData.output(filter), { replace: true })
  }, [setUrlParams, filter])

  return (
    <ProtectedPage operation={SrmOperationCode.USER_MANAGEMENT}>
      <PageHeader>
        <Text>{t('header')}</Text>
      </PageHeader>
      <PageFilter>
        <UsersFilter filters={filter} onChange={handleChangeFilter} />
      </PageFilter>
      <PageContent>
        <UsersTable activeId={userId} filter={filter} onUserClick={handleUserClick} />
      </PageContent>
      {userId && <UserAside userId={userId} onClose={handleResetUserId} />}
    </ProtectedPage>
  )
}
