/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../../../../shared/api/fragmentPageInfo/__generated__/fragmentPageInfo'
import { PriceListFragmentDoc } from '../../fragmentPriceList/__generated__/fragmentPriceList'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetPriceListsQueryVariables = Types.Exact<{
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  sortBy?: Types.InputMaybe<Types.SrmSortByPriceListsInput>
  filterSet: Types.SrmPriceListsFilterSetInput
}>

export type GetPriceListsQuery = {
  __typename?: 'Query'
  srmPriceLists: {
    __typename?: 'SrmPriceListConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmPriceListEdge'
      node?: {
        __typename?: 'SrmPriceList'
        id: string
        name: string
        type: Types.SrmPriceListType
        createdAt: string
        docCreatedAt?: string | null
        startDate: string
        endDate?: string | null
        activationDate?: string | null
        isFutureDateActivation: boolean
        hasGeoChanges: boolean
        status?: Types.SrmPriceListStatus | null
        source: Types.SrmPriceListSource
        createdBy?:
          | { __typename?: 'SrmSystemUser'; id: string; name: string }
          | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
          | null
        productCategories?: Array<{ __typename?: 'SrmProductCategory'; name: string }> | null
        priceListsGeo: {
          __typename?: 'SrmPriceListsGeo'
          deliverySchemaCode: Types.SrmDeliverySchemaCode
          cities: Array<{ __typename?: 'SrmCity'; id: string }>
          darkstores: Array<{ __typename?: 'SrmDarkstore'; id: string }>
          distributionCenters: Array<{
            __typename?: 'SrmPriceListsGeoDc'
            dc: {
              __typename?: 'SrmDistributionCenter'
              id: string
              distributorCode: Types.SrmDistributorCode
              supportsTransit: boolean
              dcCity: { __typename?: 'SrmCity'; id: string }
              targetCities?: Array<{ __typename?: 'SrmCity'; id: string }> | null
            }
            transitByDc?: {
              __typename?: 'SrmTransitDc'
              id: string
              dcCity: { __typename?: 'SrmCity'; id: string }
            } | null
          }>
        }
        warnings: Array<{
          __typename?: 'SrmWarning'
          code: Types.SrmWarningCode
          data?:
            | { __typename?: 'SrmForgottenActivation'; potentialActivationDate: string }
            | { __typename?: 'SrmMissingRegularPriceData' }
            | null
        }>
        statusHistory: Array<{
          __typename?: 'SrmPriceListStatusHistoryRecord'
          status: Types.SrmPriceListStatus
          reason?: Types.SrmPriceListStatusChangeReason | null
          createdAt: string
          createdBy?:
            | { __typename?: 'SrmSystemUser'; id: string; name: string }
            | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
            | null
        }>
      } | null
    } | null> | null
  }
}

export const GetPriceListsDocument = gql`
  query getPriceLists(
    $first: Int
    $after: String
    $sortBy: SrmSortByPriceListsInput
    $filterSet: SrmPriceListsFilterSetInput!
  ) {
    srmPriceLists(first: $first, after: $after, sortBy: $sortBy, filterSet: $filterSet) {
      pageInfo {
        ...pageInfo
      }
      totalCount
      edges {
        node {
          ...priceList
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${PriceListFragmentDoc}
`

/**
 * __useGetPriceListsQuery__
 *
 * To run a query within a React component, call `useGetPriceListsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPriceListsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPriceListsQuery({
 *   variables: {
 *      first: // value for 'first'
 *      after: // value for 'after'
 *      sortBy: // value for 'sortBy'
 *      filterSet: // value for 'filterSet'
 *   },
 * });
 */
export function useGetPriceListsQuery(
  baseOptions: Apollo.QueryHookOptions<GetPriceListsQuery, GetPriceListsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetPriceListsQuery, GetPriceListsQueryVariables>(GetPriceListsDocument, options)
}
export function useGetPriceListsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetPriceListsQuery, GetPriceListsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetPriceListsQuery, GetPriceListsQueryVariables>(GetPriceListsDocument, options)
}
export function useGetPriceListsSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetPriceListsQuery, GetPriceListsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetPriceListsQuery, GetPriceListsQueryVariables>(GetPriceListsDocument, options)
}
export type GetPriceListsQueryHookResult = ReturnType<typeof useGetPriceListsQuery>
export type GetPriceListsLazyQueryHookResult = ReturnType<typeof useGetPriceListsLazyQuery>
export type GetPriceListsSuspenseQueryHookResult = ReturnType<typeof useGetPriceListsSuspenseQuery>
export type GetPriceListsQueryResult = Apollo.QueryResult<GetPriceListsQuery, GetPriceListsQueryVariables>
