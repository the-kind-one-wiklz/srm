/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../../../../../shared/api/fragmentPageInfo/__generated__/fragmentPageInfo'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type PriceListIntersectionFragment = {
  __typename?: 'SrmPriceListIntersection'
  contractId: string
  priceList: { __typename?: 'SrmPriceList'; id: string; name: string }
}

export type GetPriceListIntersectionsQueryVariables = Types.Exact<{
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  priceListId: Types.Scalars['UUID']['input']
}>

export type GetPriceListIntersectionsQuery = {
  __typename?: 'Query'
  srmPriceListIntersections: {
    __typename?: 'SrmPriceListIntersectionConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmPriceListIntersectionEdge'
      node?: {
        __typename?: 'SrmPriceListIntersection'
        contractId: string
        priceList: { __typename?: 'SrmPriceList'; id: string; name: string }
      } | null
    } | null> | null
  }
}

export const PriceListIntersectionFragmentDoc = gql`
  fragment priceListIntersection on SrmPriceListIntersection {
    contractId
    priceList {
      id
      name
    }
  }
`
export const GetPriceListIntersectionsDocument = gql`
  query getPriceListIntersections($after: String, $first: Int, $priceListId: UUID!) {
    srmPriceListIntersections(after: $after, first: $first, priceListId: $priceListId) {
      pageInfo {
        ...pageInfo
      }
      totalCount
      edges {
        node {
          ...priceListIntersection
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${PriceListIntersectionFragmentDoc}
`

/**
 * __useGetPriceListIntersectionsQuery__
 *
 * To run a query within a React component, call `useGetPriceListIntersectionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPriceListIntersectionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPriceListIntersectionsQuery({
 *   variables: {
 *      after: // value for 'after'
 *      first: // value for 'first'
 *      priceListId: // value for 'priceListId'
 *   },
 * });
 */
export function useGetPriceListIntersectionsQuery(
  baseOptions: Apollo.QueryHookOptions<GetPriceListIntersectionsQuery, GetPriceListIntersectionsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetPriceListIntersectionsQuery, GetPriceListIntersectionsQueryVariables>(
    GetPriceListIntersectionsDocument,
    options,
  )
}
export function useGetPriceListIntersectionsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetPriceListIntersectionsQuery, GetPriceListIntersectionsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetPriceListIntersectionsQuery, GetPriceListIntersectionsQueryVariables>(
    GetPriceListIntersectionsDocument,
    options,
  )
}
export function useGetPriceListIntersectionsSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<
    GetPriceListIntersectionsQuery,
    GetPriceListIntersectionsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetPriceListIntersectionsQuery, GetPriceListIntersectionsQueryVariables>(
    GetPriceListIntersectionsDocument,
    options,
  )
}
export type GetPriceListIntersectionsQueryHookResult = ReturnType<typeof useGetPriceListIntersectionsQuery>
export type GetPriceListIntersectionsLazyQueryHookResult = ReturnType<typeof useGetPriceListIntersectionsLazyQuery>
export type GetPriceListIntersectionsSuspenseQueryHookResult = ReturnType<
  typeof useGetPriceListIntersectionsSuspenseQuery
>
export type GetPriceListIntersectionsQueryResult = Apollo.QueryResult<
  GetPriceListIntersectionsQuery,
  GetPriceListIntersectionsQueryVariables
>
