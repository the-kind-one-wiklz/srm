/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../../../../shared/api/fragmentPageInfo/__generated__/fragmentPageInfo'
import { PriceListPositionFragmentDoc } from '../../fragmentPriceListPosition/__generated__/fragmentPriceListPosition'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetPriceListPositionsQueryVariables = Types.Exact<{
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  priceListId: Types.Scalars['UUID']['input']
  searchQuery?: Types.InputMaybe<Types.Scalars['String']['input']>
}>

export type GetPriceListPositionsQuery = {
  __typename?: 'Query'
  priceListPositions: {
    __typename?: 'SrmPriceListPositionConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmPriceListPositionEdge'
      node?: {
        __typename?: 'SrmPriceListPosition'
        prices: Array<{
          __typename?: 'SrmPriceListPositionPrice'
          priceListPositionId: string
          price: number
          deletedAt?: string | null
          deletedBy?:
            | { __typename?: 'SrmSystemUser'; id: string; name: string }
            | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
            | null
          priceHistory: Array<{
            __typename?: 'SrmPriceHistoryPosition'
            createdAt: string
            typeCode: Types.SrmPriceChangeActionCode
            value: number
            createdBy?:
              | { __typename?: 'SrmSystemUser'; id: string; name: string }
              | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
              | null
          }>
          warnings: Array<{
            __typename?: 'SrmWarning'
            code: Types.SrmWarningCode
            data?:
              | { __typename?: 'SrmForgottenActivation' }
              | {
                  __typename?: 'SrmMissingRegularPriceData'
                  deliverySchemaCode: Types.SrmDeliverySchemaCode
                  cities: Array<{
                    __typename?: 'SrmMissingRegularPriceCity'
                    id: string
                    name: string
                    warehousesCount?: number | null
                  }>
                }
              | null
          }>
        }>
        product: {
          __typename?: 'SrmProduct'
          id: string
          name: string
          manufacturer?: { __typename?: 'SrmManufacturer'; name: string } | null
        }
      } | null
    } | null> | null
  }
}

export const GetPriceListPositionsDocument = gql`
  query getPriceListPositions($after: String, $first: Int, $priceListId: UUID!, $searchQuery: String) {
    priceListPositions: srmPriceListPrices(
      after: $after
      first: $first
      priceListId: $priceListId
      searchQuery: $searchQuery
    ) {
      pageInfo {
        ...pageInfo
      }
      totalCount
      edges {
        node {
          ...priceListPosition
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${PriceListPositionFragmentDoc}
`

/**
 * __useGetPriceListPositionsQuery__
 *
 * To run a query within a React component, call `useGetPriceListPositionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPriceListPositionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPriceListPositionsQuery({
 *   variables: {
 *      after: // value for 'after'
 *      first: // value for 'first'
 *      priceListId: // value for 'priceListId'
 *      searchQuery: // value for 'searchQuery'
 *   },
 * });
 */
export function useGetPriceListPositionsQuery(
  baseOptions: Apollo.QueryHookOptions<GetPriceListPositionsQuery, GetPriceListPositionsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetPriceListPositionsQuery, GetPriceListPositionsQueryVariables>(
    GetPriceListPositionsDocument,
    options,
  )
}
export function useGetPriceListPositionsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetPriceListPositionsQuery, GetPriceListPositionsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetPriceListPositionsQuery, GetPriceListPositionsQueryVariables>(
    GetPriceListPositionsDocument,
    options,
  )
}
export function useGetPriceListPositionsSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetPriceListPositionsQuery, GetPriceListPositionsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetPriceListPositionsQuery, GetPriceListPositionsQueryVariables>(
    GetPriceListPositionsDocument,
    options,
  )
}
export type GetPriceListPositionsQueryHookResult = ReturnType<typeof useGetPriceListPositionsQuery>
export type GetPriceListPositionsLazyQueryHookResult = ReturnType<typeof useGetPriceListPositionsLazyQuery>
export type GetPriceListPositionsSuspenseQueryHookResult = ReturnType<typeof useGetPriceListPositionsSuspenseQuery>
export type GetPriceListPositionsQueryResult = Apollo.QueryResult<
  GetPriceListPositionsQuery,
  GetPriceListPositionsQueryVariables
>
