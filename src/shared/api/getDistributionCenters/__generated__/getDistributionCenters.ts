/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../fragmentPageInfo/__generated__/fragmentPageInfo'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type DistributionCenterFragment = {
  __typename?: 'SrmDistributionCenter'
  id: string
  distributorCode: Types.SrmDistributorCode
  supportsTransit: boolean
  dcCity: { __typename?: 'SrmCity'; id: string }
  targetCities?: Array<{ __typename?: 'SrmCity'; id: string }> | null
}

export type GetDistributionCentersQueryVariables = Types.Exact<{
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
}>

export type GetDistributionCentersQuery = {
  __typename?: 'Query'
  srmDistributionCenters: {
    __typename?: 'SrmDistributionCenterConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmDistributionCenterEdge'
      node?: {
        __typename?: 'SrmDistributionCenter'
        id: string
        distributorCode: Types.SrmDistributorCode
        supportsTransit: boolean
        dcCity: { __typename?: 'SrmCity'; id: string }
        targetCities?: Array<{ __typename?: 'SrmCity'; id: string }> | null
      } | null
    } | null> | null
  }
}

export const DistributionCenterFragmentDoc = gql`
  fragment distributionCenter on SrmDistributionCenter {
    id
    dcCity {
      id
    }
    distributorCode
    supportsTransit
    targetCities {
      id
    }
  }
`
export const GetDistributionCentersDocument = gql`
  query getDistributionCenters($first: Int, $after: String) {
    srmDistributionCenters(first: $first, after: $after) {
      totalCount
      pageInfo {
        ...pageInfo
      }
      edges {
        node {
          ...distributionCenter
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${DistributionCenterFragmentDoc}
`

/**
 * __useGetDistributionCentersQuery__
 *
 * To run a query within a React component, call `useGetDistributionCentersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetDistributionCentersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetDistributionCentersQuery({
 *   variables: {
 *      first: // value for 'first'
 *      after: // value for 'after'
 *   },
 * });
 */
export function useGetDistributionCentersQuery(
  baseOptions?: Apollo.QueryHookOptions<GetDistributionCentersQuery, GetDistributionCentersQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetDistributionCentersQuery, GetDistributionCentersQueryVariables>(
    GetDistributionCentersDocument,
    options,
  )
}
export function useGetDistributionCentersLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetDistributionCentersQuery, GetDistributionCentersQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetDistributionCentersQuery, GetDistributionCentersQueryVariables>(
    GetDistributionCentersDocument,
    options,
  )
}
export function useGetDistributionCentersSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetDistributionCentersQuery, GetDistributionCentersQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetDistributionCentersQuery, GetDistributionCentersQueryVariables>(
    GetDistributionCentersDocument,
    options,
  )
}
export type GetDistributionCentersQueryHookResult = ReturnType<typeof useGetDistributionCentersQuery>
export type GetDistributionCentersLazyQueryHookResult = ReturnType<typeof useGetDistributionCentersLazyQuery>
export type GetDistributionCentersSuspenseQueryHookResult = ReturnType<typeof useGetDistributionCentersSuspenseQuery>
export type GetDistributionCentersQueryResult = Apollo.QueryResult<
  GetDistributionCentersQuery,
  GetDistributionCentersQueryVariables
>
