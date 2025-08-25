/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../fragmentPageInfo/__generated__/fragmentPageInfo'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ProductFragment = { __typename?: 'SrmProduct'; id: string; name: string }

export type SrmProductsQueryVariables = Types.Exact<{
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  searchQuery?: Types.InputMaybe<Types.Scalars['String']['input']>
}>

export type SrmProductsQuery = {
  __typename?: 'Query'
  srmProducts: {
    __typename?: 'SrmProductConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmProductEdge'
      node?: { __typename?: 'SrmProduct'; id: string; name: string } | null
    } | null> | null
  }
}

export const ProductFragmentDoc = gql`
  fragment product on SrmProduct {
    id
    name
  }
`
export const SrmProductsDocument = gql`
  query SrmProducts($first: Int, $after: String, $searchQuery: String) {
    srmProducts(first: $first, after: $after, searchQuery: $searchQuery) {
      totalCount
      pageInfo {
        ...pageInfo
      }
      edges {
        node {
          ...product
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${ProductFragmentDoc}
`

/**
 * __useSrmProductsQuery__
 *
 * To run a query within a React component, call `useSrmProductsQuery` and pass it any options that fit your needs.
 * When your component renders, `useSrmProductsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSrmProductsQuery({
 *   variables: {
 *      first: // value for 'first'
 *      after: // value for 'after'
 *      searchQuery: // value for 'searchQuery'
 *   },
 * });
 */
export function useSrmProductsQuery(
  baseOptions?: Apollo.QueryHookOptions<SrmProductsQuery, SrmProductsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<SrmProductsQuery, SrmProductsQueryVariables>(SrmProductsDocument, options)
}
export function useSrmProductsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<SrmProductsQuery, SrmProductsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<SrmProductsQuery, SrmProductsQueryVariables>(SrmProductsDocument, options)
}
export function useSrmProductsSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<SrmProductsQuery, SrmProductsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<SrmProductsQuery, SrmProductsQueryVariables>(SrmProductsDocument, options)
}
export type SrmProductsQueryHookResult = ReturnType<typeof useSrmProductsQuery>
export type SrmProductsLazyQueryHookResult = ReturnType<typeof useSrmProductsLazyQuery>
export type SrmProductsSuspenseQueryHookResult = ReturnType<typeof useSrmProductsSuspenseQuery>
export type SrmProductsQueryResult = Apollo.QueryResult<SrmProductsQuery, SrmProductsQueryVariables>
