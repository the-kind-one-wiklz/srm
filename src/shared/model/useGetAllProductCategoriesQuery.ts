import {
  GetProductCategoriesDocument,
  type GetProductCategoriesQuery,
  type GetProductCategoriesQueryVariables,
} from '../api/getProductCategories/__generated__/getProductCategories'
import { generateUseAllPagesQuery } from '../lib/generateUseAllPagesQuery'

export const useGetAllProductCategoriesQuery = generateUseAllPagesQuery<
  GetProductCategoriesQuery,
  GetProductCategoriesQueryVariables
>({ query: GetProductCategoriesDocument })
