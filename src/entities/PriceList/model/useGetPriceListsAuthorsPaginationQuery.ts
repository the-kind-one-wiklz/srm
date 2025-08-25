import type { SystemUserFragment, UserFragment } from 'src/shared/api/getUsers/__generated__/getUsers'
import { generateUsePaginationQuery } from 'src/shared/lib/generateUsePaginationQuery'

import {
  GetPriceListsAuthorsDocument,
  type GetPriceListsAuthorsQuery,
  type GetPriceListsAuthorsQueryVariables,
} from '../api/getPriceListsAuthors/__generated__/getPriceListsAuthors'

export const useGetPriceListsAuthorsPaginationQuery = generateUsePaginationQuery<
  GetPriceListsAuthorsQuery,
  GetPriceListsAuthorsQueryVariables,
  UserFragment | SystemUserFragment
>({ name: 'srmPriceListsAuthors', query: GetPriceListsAuthorsDocument })
