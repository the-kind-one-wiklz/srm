import { IS_PRODUCTION_STAND } from './stand'

export type UserRole = 'SRM-USERS-DEV' | 'SRM-USERS-PROD'

export const SRM_ROLES: UserRole[] = IS_PRODUCTION_STAND ? ['SRM-USERS-PROD'] : ['SRM-USERS-DEV']
