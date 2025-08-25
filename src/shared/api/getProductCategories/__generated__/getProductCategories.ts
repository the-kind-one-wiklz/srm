/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../fragmentPageInfo/__generated__/fragmentPageInfo'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ProductCategoryFragment = { __typename?: 'SrmProductCategory'; id: string; name: string }

export type GetProductCategoriesQueryVariables = Types.Exact<{
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  searchQuery?: Types.InputMaybe<Types.Scalars['String']['input']>
}>

export type GetProductCategoriesQuery = {
  __typename?: 'Query'
  srmProductCategories: {
    __typename?: 'SrmProductCategoryConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmProductCategoryEdge'
      node?: { __typename?: 'SrmProductCategory'; id: string; name: string } | null
    } | null> | null
  }
}

export const ProductCategoryFragmentDoc = gql`
  fragment productCategory on SrmProductCategory {
    id
    name
  }
`
export const GetProductCategoriesDocument = gql`
  query getProductCategories($after: String, $first: Int, $searchQuery: String) {
    srmProductCategories(after: $after, first: $first, searchQuery: $searchQuery) {
      totalCount
      pageInfo {
        ...pageInfo
      }
      edges {
        node {
          ...productCategory
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${ProductCategoryFragmentDoc}
`

/**
 * __useGetProductCategoriesQuery__
 *
 * To run a query within a React component, call `useGetProductCategoriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductCategoriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductCategoriesQuery({
 *   variables: {
 *      after: // value for 'after'
 *      first: // value for 'first'
 *      searchQuery: // value for 'searchQuery'
 *   },
 * });
 */
export function useGetProductCategoriesQuery(
  baseOptions?: Apollo.QueryHookOptions<GetProductCategoriesQuery, GetProductCategoriesQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetProductCategoriesQuery, GetProductCategoriesQueryVariables>(
    GetProductCategoriesDocument,
    options,
  )
}
export function useGetProductCategoriesLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetProductCategoriesQuery, GetProductCategoriesQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetProductCategoriesQuery, GetProductCategoriesQueryVariables>(
    GetProductCategoriesDocument,
    options,
  )
}
export function useGetProductCategoriesSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetProductCategoriesQuery, GetProductCategoriesQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetProductCategoriesQuery, GetProductCategoriesQueryVariables>(
    GetProductCategoriesDocument,
    options,
  )
}
export type GetProductCategoriesQueryHookResult = ReturnType<typeof useGetProductCategoriesQuery>
export type GetProductCategoriesLazyQueryHookResult = ReturnType<typeof useGetProductCategoriesLazyQuery>
export type GetProductCategoriesSuspenseQueryHookResult = ReturnType<typeof useGetProductCategoriesSuspenseQuery>
export type GetProductCategoriesQueryResult = Apollo.QueryResult<
  GetProductCategoriesQuery,
  GetProductCategoriesQueryVariables
>
