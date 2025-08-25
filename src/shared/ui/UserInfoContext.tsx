import { Guard, useAuthProfile, usePermission } from '@ecom-web/react-backoffice-ui'
import { type FC, type PropsWithChildren, createContext, useContext } from 'react'

import { SrmOperationCode, SrmUserRoleCode } from 'src/__generated__/globalTypes'

import { type GetUserInfoQuery, useGetUserInfoQuery } from '../api/getUserInfo/__generated__/getUserInfo'
import { SRM_ROLES } from '../config/roles'

type UserInfoContextType = GetUserInfoQuery['srmUserInfo'] | null

const MOCKED_USER_INFO: UserInfoContextType = {
  id: '1',
  firstName: 'Иван',
  lastName: 'Иванов',
  middleName: 'Иванович',
  productCategories: [
    {
      id: '2',
      name: 'Безалкогольные напитки',
    },
  ],
  allowedOperations: [
    SrmOperationCode.BASE_PERMISSIONS,
    SrmOperationCode.PRICE_LIST_MANAGEMENT,
    SrmOperationCode.VIEW_PERSONAL_DATA,
    SrmOperationCode.SUPPLIER_MANAGEMENT,
    SrmOperationCode.CONTRACT_MANAGEMENT,
    SrmOperationCode.USER_MANAGEMENT,
    SrmOperationCode.VIEW_PRICES,
    SrmOperationCode.MANUAL_PRICE_LISTS_IMPORT_POSSIBILITY_MANAGEMENT,
  ],
  roleCode: SrmUserRoleCode.SUPERVISOR,
}

const UserInfoContext = createContext<UserInfoContextType>(null)

export const UserInfoProvider: FC<PropsWithChildren> = ({ children }) => {
  const profile = useAuthProfile()
  const hasSrmRole = usePermission({ roles: SRM_ROLES })
  const { data, loading } = useGetUserInfoQuery({
    fetchPolicy: 'no-cache',
    skip: !profile || !hasSrmRole,
  })

  if (!loading && !hasSrmRole) {
    return <Guard />
  }

  if (!data?.srmUserInfo) {
    return null
  }

  return <UserInfoContext.Provider value={data.srmUserInfo}>{children}</UserInfoContext.Provider>
}

export const MockedUserInfoProvider: FC<PropsWithChildren<{ value?: UserInfoContextType }>> = ({
  value = MOCKED_USER_INFO,
  children,
}) => <UserInfoContext.Provider value={value}>{children}</UserInfoContext.Provider>

export const useUserInfo = () => {
  const context = useContext(UserInfoContext)

  if (!context) {
    throw new Error('useUserInfo must be used within a UserInfoProvider')
  }

  return context
}
