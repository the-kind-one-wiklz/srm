import { useMemo } from 'react'

import { type SrmOperationCode, SrmUserRoleCode } from 'src/__generated__/globalTypes'

import { useUserInfo } from '../../ui/UserInfoContext'

export interface UsePermissionParamsType {
  operation?: SrmOperationCode
  productCategories?: { name: string }[] | null
  role?: SrmUserRoleCode
}

type UsePermissionType = (params: UsePermissionParamsType) => boolean

export const usePermission: UsePermissionType = ({ operation, productCategories, role }) => {
  const user = useUserInfo()

  const hasOperation = useMemo(
    () => (operation ? user.allowedOperations.includes(operation) : true),
    [operation, user.allowedOperations],
  )
  const hasRole = role ? user.roleCode === role : true
  const hasProductCategory = useMemo(() => {
    if (
      ![SrmUserRoleCode.VIEWER, SrmUserRoleCode.CATEGORY_MANAGER, SrmUserRoleCode.CATEGORY_DIRECTOR].includes(
        user.roleCode,
      )
    ) {
      return true
    }

    if (!productCategories?.length) {
      return true
    }

    const userCategoriesMap = user.productCategories.reduce<Partial<Record<string, true>>>((acc, { name }) => {
      acc[name] = true
      return acc
    }, {})

    return productCategories.some((category) => userCategoriesMap[category.name])
  }, [productCategories, user.productCategories, user.roleCode])

  return hasOperation && hasRole && hasProductCategory
}
