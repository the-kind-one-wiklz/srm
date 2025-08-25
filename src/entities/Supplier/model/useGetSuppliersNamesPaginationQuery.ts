import { generateUsePaginationQuery } from 'src/shared/lib/generateUsePaginationQuery'

import {
  GetSuppliersNamesDocument,
  type GetSuppliersNamesFragment,
  type GetSuppliersNamesQuery,
  type GetSuppliersNamesQueryVariables,
} from '../api/getSuppliersNames/__generated__/getSuppliersNames'

export const useGetSuppliersNamesPaginationQuery = generateUsePaginationQuery<
  GetSuppliersNamesQuery,
  GetSuppliersNamesQueryVariables,
  GetSuppliersNamesFragment
>({ name: 'srmSuppliers', query: GetSuppliersNamesDocument })
