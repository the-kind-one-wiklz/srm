/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../../../../shared/api/fragmentPageInfo/__generated__/fragmentPageInfo'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetSuppliersNamesFragment = { __typename?: 'SrmSupplier'; id: string; name: string }

export type GetSuppliersNamesQueryVariables = Types.Exact<{
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  srmSuppliersSearchQuery?: Types.InputMaybe<Types.Scalars['String']['input']>
}>

export type GetSuppliersNamesQuery = {
  __typename?: 'Query'
  srmSuppliers: {
    __typename?: 'SrmSupplierConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmSupplierEdge'
      node?: { __typename?: 'SrmSupplier'; id: string; name: string } | null
    } | null> | null
  }
}

export const GetSuppliersNamesFragmentDoc = gql`
  fragment getSuppliersNames on SrmSupplier {
    id
    name
  }
`
export const GetSuppliersNamesDocument = gql`
  query getSuppliersNames($first: Int, $after: String, $srmSuppliersSearchQuery: String) {
    srmSuppliers(first: $first, after: $after, filterSet: { searchQuery: $srmSuppliersSearchQuery }) {
      pageInfo {
        ...pageInfo
      }
      totalCount
      edges {
        node {
          ...getSuppliersNames
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${GetSuppliersNamesFragmentDoc}
`

/**
 * __useGetSuppliersNamesQuery__
 *
 * To run a query within a React component, call `useGetSuppliersNamesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetSuppliersNamesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetSuppliersNamesQuery({
 *   variables: {
 *      first: // value for 'first'
 *      after: // value for 'after'
 *      srmSuppliersSearchQuery: // value for 'srmSuppliersSearchQuery'
 *   },
 * });
 */
export function useGetSuppliersNamesQuery(
  baseOptions?: Apollo.QueryHookOptions<GetSuppliersNamesQuery, GetSuppliersNamesQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetSuppliersNamesQuery, GetSuppliersNamesQueryVariables>(GetSuppliersNamesDocument, options)
}
export function useGetSuppliersNamesLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetSuppliersNamesQuery, GetSuppliersNamesQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetSuppliersNamesQuery, GetSuppliersNamesQueryVariables>(
    GetSuppliersNamesDocument,
    options,
  )
}
export function useGetSuppliersNamesSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetSuppliersNamesQuery, GetSuppliersNamesQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetSuppliersNamesQuery, GetSuppliersNamesQueryVariables>(
    GetSuppliersNamesDocument,
    options,
  )
}
export type GetSuppliersNamesQueryHookResult = ReturnType<typeof useGetSuppliersNamesQuery>
export type GetSuppliersNamesLazyQueryHookResult = ReturnType<typeof useGetSuppliersNamesLazyQuery>
export type GetSuppliersNamesSuspenseQueryHookResult = ReturnType<typeof useGetSuppliersNamesSuspenseQuery>
export type GetSuppliersNamesQueryResult = Apollo.QueryResult<GetSuppliersNamesQuery, GetSuppliersNamesQueryVariables>
