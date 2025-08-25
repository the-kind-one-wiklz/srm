import { generateUsePaginationQuery } from 'src/shared/lib/generateUsePaginationQuery'

import {
  GetSuppliersDocument,
  type GetSuppliersFragment,
  type GetSuppliersQuery,
  type GetSuppliersQueryVariables,
} from '../api/getSuppliers/__generated__/getSuppliers'

export const useGetSuppliersPaginationQuery = generateUsePaginationQuery<
  GetSuppliersQuery,
  GetSuppliersQueryVariables,
  GetSuppliersFragment
>({ name: 'srmSuppliers', query: GetSuppliersDocument })
