import {
  type ProductFragment,
  SrmProductsDocument,
  type SrmProductsQuery,
  type SrmProductsQueryVariables,
} from '../api/getProducts/__generated__/getProducts'
import { generateUsePaginationQuery } from '../lib/generateUsePaginationQuery'

export const useGetProductsPaginationQuery = generateUsePaginationQuery<
  SrmProductsQuery,
  SrmProductsQueryVariables,
  ProductFragment
>({ name: 'srmProducts', query: SrmProductsDocument })
