/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PriceListFragmentDoc } from '../../fragmentPriceList/__generated__/fragmentPriceList'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetPriceListQueryVariables = Types.Exact<{
  contractId: Types.Scalars['UUID']['input']
  priceListsId?: Types.InputMaybe<Array<Types.Scalars['UUID']['input']> | Types.Scalars['UUID']['input']>
}>

export type GetPriceListQuery = {
  __typename?: 'Query'
  priceLists: {
    __typename?: 'SrmPriceListConnection'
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

export const GetPriceListDocument = gql`
  query getPriceList($contractId: UUID!, $priceListsId: [UUID!]) {
    priceLists: srmPriceLists(filterSet: { contractId: $contractId, ids: $priceListsId }) {
      edges {
        node {
          ...priceList
        }
      }
    }
  }
  ${PriceListFragmentDoc}
`

/**
 * __useGetPriceListQuery__
 *
 * To run a query within a React component, call `useGetPriceListQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPriceListQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPriceListQuery({
 *   variables: {
 *      contractId: // value for 'contractId'
 *      priceListsId: // value for 'priceListsId'
 *   },
 * });
 */
export function useGetPriceListQuery(
  baseOptions: Apollo.QueryHookOptions<GetPriceListQuery, GetPriceListQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetPriceListQuery, GetPriceListQueryVariables>(GetPriceListDocument, options)
}
export function useGetPriceListLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetPriceListQuery, GetPriceListQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetPriceListQuery, GetPriceListQueryVariables>(GetPriceListDocument, options)
}
export function useGetPriceListSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetPriceListQuery, GetPriceListQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetPriceListQuery, GetPriceListQueryVariables>(GetPriceListDocument, options)
}
export type GetPriceListQueryHookResult = ReturnType<typeof useGetPriceListQuery>
export type GetPriceListLazyQueryHookResult = ReturnType<typeof useGetPriceListLazyQuery>
export type GetPriceListSuspenseQueryHookResult = ReturnType<typeof useGetPriceListSuspenseQuery>
export type GetPriceListQueryResult = Apollo.QueryResult<GetPriceListQuery, GetPriceListQueryVariables>
