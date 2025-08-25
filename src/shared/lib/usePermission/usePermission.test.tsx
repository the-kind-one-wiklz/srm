import { renderHook } from '@testing-library/react'

import { SrmOperationCode, SrmUserRoleCode } from 'src/__generated__/globalTypes'
import { MockedUserInfoProvider } from 'src/shared/ui/UserInfoContext'

import { type UsePermissionParamsType, usePermission } from './usePermission'

const TEST_USER = {
  id: '1',
  firstName: 'Иван',
  lastName: 'Иванов',
  productCategories: [
    {
      id: '2',
      name: 'Безалкогольные напитки',
    },
  ],
  allowedOperations: [
    SrmOperationCode.BASE_PERMISSIONS,
    SrmOperationCode.VIEW_PRICES,
    SrmOperationCode.PRICE_LIST_MANAGEMENT,
  ],
  roleCode: SrmUserRoleCode.CATEGORY_MANAGER,
}

const renderUsePermissionHook = (initialProps: UsePermissionParamsType, roleCode?: SrmUserRoleCode) =>
  renderHook(usePermission, {
    initialProps,
    wrapper: ({ children }) => (
      <MockedUserInfoProvider value={{ ...TEST_USER, roleCode: roleCode ?? TEST_USER.roleCode }}>
        {children}
      </MockedUserInfoProvider>
    ),
  })

describe('usePermission hook', () => {
  test('должен вернуть true при наличии операции', () => {
    const { result } = renderUsePermissionHook({ operation: SrmOperationCode.BASE_PERMISSIONS })

    expect(result.current).toBeTruthy()
  })

  test('должен вернуть false при отсутствии операции', () => {
    const { result } = renderUsePermissionHook({ operation: SrmOperationCode.USER_MANAGEMENT })

    expect(result.current).toBeFalsy()
  })

  test('должен вернуть true при наличии хотя бы 1 пересекающейся категории', () => {
    const { result } = renderUsePermissionHook({
      productCategories: [
        {
          name: 'Безалкогольные напитки',
        },
        {
          name: 'Гигиена',
        },
      ],
    })

    expect(result.current).toBeTruthy()
  })

  test('должен вернуть false при отсутствии пересекающихся категорий', () => {
    const { result } = renderUsePermissionHook({
      productCategories: [
        {
          name: 'Гигиена',
        },
      ],
    })

    expect(result.current).toBeFalsy()
  })

  test('должен вернуть true при совпадении роли', () => {
    const { result } = renderUsePermissionHook({
      role: SrmUserRoleCode.CATEGORY_MANAGER,
    })

    expect(result.current).toBeTruthy()
  })

  test('должен вернуть false при не совпадении роли', () => {
    const { result } = renderUsePermissionHook({
      role: SrmUserRoleCode.LIMITED_VIEWER,
    })

    expect(result.current).toBeFalsy()
  })

  test('должен вернуть true при пересечении категорий и наличии операции', () => {
    const { result } = renderUsePermissionHook({
      operation: SrmOperationCode.VIEW_PRICES,
      productCategories: [
        {
          name: 'Безалкогольные напитки',
        },
        {
          name: 'Гигиена',
        },
      ],
    })

    expect(result.current).toBeTruthy()
  })

  test.each([SrmUserRoleCode.VIEWER, SrmUserRoleCode.CATEGORY_MANAGER, SrmUserRoleCode.CATEGORY_DIRECTOR])(
    'должен вернуть false при наличии операции и отсутствии пересекающихся категории для роли %s',
    (roleCode) => {
      const { result } = renderUsePermissionHook(
        {
          operation: SrmOperationCode.PRICE_LIST_MANAGEMENT,
          productCategories: [
            {
              name: 'Гигиена',
            },
          ],
        },
        roleCode,
      )

      expect(result.current).toBeFalsy()
    },
  )
})
