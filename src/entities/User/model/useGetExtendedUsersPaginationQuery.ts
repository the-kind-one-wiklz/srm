import { generateUsePaginationQuery } from 'src/shared/lib/generateUsePaginationQuery'

import {
  type ExtendedUserFragment,
  GetExtendedUsersDocument,
  type GetExtendedUsersQuery,
  type GetExtendedUsersQueryVariables,
} from '../api/getExtendedUsers/__generated__/getExtendedUsers'

export const useGetExtendedUsersPaginationQuery = generateUsePaginationQuery<
  GetExtendedUsersQuery,
  GetExtendedUsersQueryVariables,
  ExtendedUserFragment
>({ name: 'srmExtendedUsers', query: GetExtendedUsersDocument })
