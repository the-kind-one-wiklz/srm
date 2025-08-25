/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../../../../shared/api/fragmentPageInfo/__generated__/fragmentPageInfo'
import { UserFragmentDoc, SystemUserFragmentDoc } from '../../../../../shared/api/getUsers/__generated__/getUsers'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetPriceListsAuthorsQueryVariables = Types.Exact<{
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  searchQuery?: Types.InputMaybe<Types.Scalars['String']['input']>
}>

export type GetPriceListsAuthorsQuery = {
  __typename?: 'Query'
  srmPriceListsAuthors: {
    __typename?: 'SrmAuthorUnionConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmAuthorUnionEdge'
      node?:
        | { __typename?: 'SrmSystemUser'; id: string; name: string }
        | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
        | null
    } | null> | null
  }
}

export const GetPriceListsAuthorsDocument = gql`
  query getPriceListsAuthors($first: Int, $after: String, $searchQuery: String) {
    srmPriceListsAuthors(first: $first, after: $after, searchQuery: $searchQuery) {
      totalCount
      pageInfo {
        ...pageInfo
      }
      edges {
        node {
          ...user
          ...systemUser
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${UserFragmentDoc}
  ${SystemUserFragmentDoc}
`

/**
 * __useGetPriceListsAuthorsQuery__
 *
 * To run a query within a React component, call `useGetPriceListsAuthorsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPriceListsAuthorsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPriceListsAuthorsQuery({
 *   variables: {
 *      first: // value for 'first'
 *      after: // value for 'after'
 *      searchQuery: // value for 'searchQuery'
 *   },
 * });
 */
export function useGetPriceListsAuthorsQuery(
  baseOptions?: Apollo.QueryHookOptions<GetPriceListsAuthorsQuery, GetPriceListsAuthorsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetPriceListsAuthorsQuery, GetPriceListsAuthorsQueryVariables>(
    GetPriceListsAuthorsDocument,
    options,
  )
}
export function useGetPriceListsAuthorsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetPriceListsAuthorsQuery, GetPriceListsAuthorsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetPriceListsAuthorsQuery, GetPriceListsAuthorsQueryVariables>(
    GetPriceListsAuthorsDocument,
    options,
  )
}
export function useGetPriceListsAuthorsSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetPriceListsAuthorsQuery, GetPriceListsAuthorsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetPriceListsAuthorsQuery, GetPriceListsAuthorsQueryVariables>(
    GetPriceListsAuthorsDocument,
    options,
  )
}
export type GetPriceListsAuthorsQueryHookResult = ReturnType<typeof useGetPriceListsAuthorsQuery>
export type GetPriceListsAuthorsLazyQueryHookResult = ReturnType<typeof useGetPriceListsAuthorsLazyQuery>
export type GetPriceListsAuthorsSuspenseQueryHookResult = ReturnType<typeof useGetPriceListsAuthorsSuspenseQuery>
export type GetPriceListsAuthorsQueryResult = Apollo.QueryResult<
  GetPriceListsAuthorsQuery,
  GetPriceListsAuthorsQueryVariables
>
