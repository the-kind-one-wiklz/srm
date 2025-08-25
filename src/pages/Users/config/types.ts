import type { SrmUserRoleCode } from 'src/__generated__/globalTypes'
import type { GetExtendedUsersQueryVariables } from 'src/entities/User'

export type FilterType = GetExtendedUsersQueryVariables['filterSet']

export interface UserAsideFormType {
  productCategoriesIds: string[]
  userRole: SrmUserRoleCode
}
