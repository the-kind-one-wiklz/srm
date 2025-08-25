import { SrmUserRoleCode } from 'src/__generated__/globalTypes'

import type { FilterType } from './types'

export const I18N_ROOT_KEY = 'pages.Users'
export const ACTIVE_USER_PARAM_NAME = 'activeUserId'
export const DEFAULT_FILTER_VALUE: FilterType = {}
export const USERS_TABLE_SORTING_STATE = 'USERS_TABLE_SORTING_STATE'
export const USERS_TABLE_COLUMNS_STATE = 'USERS_TABLE_COLUMNS_STATE'

export const ROLES_WITH_CATEGORIES = [
  SrmUserRoleCode.VIEWER,
  SrmUserRoleCode.CATEGORY_MANAGER,
  SrmUserRoleCode.CATEGORY_DIRECTOR,
]

export const SELECT_ALL_OPTION_VALUE = 'allCategories'
