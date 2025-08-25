/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../../../../shared/api/fragmentPageInfo/__generated__/fragmentPageInfo'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetContractsFragment = {
  __typename?: 'SrmContract'
  name: string
  status: Types.SrmContractStatus
  startDate?: string | null
  endDate?: string | null
  id: string
  hasWarnings: boolean
  supplier: { __typename?: 'SrmSupplier'; name: string }
  cities?: Array<{ __typename?: 'SrmCity'; name: string }> | null
  productCategories?: Array<{ __typename?: 'SrmProductCategory'; name: string }> | null
}

export type GetContractsQueryVariables = Types.Exact<{
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  sortBy?: Types.InputMaybe<Types.SrmSortByContractsInput>
  filterSet: Types.SrmContractsFilterSetInput
}>

export type GetContractsQuery = {
  __typename?: 'Query'
  srmContracts: {
    __typename?: 'SrmContractConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmContractEdge'
      node?: {
        __typename?: 'SrmContract'
        name: string
        status: Types.SrmContractStatus
        startDate?: string | null
        endDate?: string | null
        id: string
        hasWarnings: boolean
        supplier: { __typename?: 'SrmSupplier'; name: string }
        cities?: Array<{ __typename?: 'SrmCity'; name: string }> | null
        productCategories?: Array<{ __typename?: 'SrmProductCategory'; name: string }> | null
      } | null
    } | null> | null
  }
}

export const GetContractsFragmentDoc = gql`
  fragment getContracts on SrmContract {
    name
    supplier {
      name
    }
    cities {
      name
    }
    status
    startDate
    endDate
    id
    productCategories {
      name
    }
    hasWarnings
  }
`
export const GetContractsDocument = gql`
  query getContracts(
    $first: Int
    $after: String
    $sortBy: SrmSortByContractsInput
    $filterSet: SrmContractsFilterSetInput!
  ) {
    srmContracts(first: $first, after: $after, sortBy: $sortBy, filterSet: $filterSet) {
      pageInfo {
        ...pageInfo
      }
      totalCount
      edges {
        node {
          ...getContracts
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${GetContractsFragmentDoc}
`

/**
 * __useGetContractsQuery__
 *
 * To run a query within a React component, call `useGetContractsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetContractsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetContractsQuery({
 *   variables: {
 *      first: // value for 'first'
 *      after: // value for 'after'
 *      sortBy: // value for 'sortBy'
 *      filterSet: // value for 'filterSet'
 *   },
 * });
 */
export function useGetContractsQuery(
  baseOptions: Apollo.QueryHookOptions<GetContractsQuery, GetContractsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetContractsQuery, GetContractsQueryVariables>(GetContractsDocument, options)
}
export function useGetContractsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetContractsQuery, GetContractsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetContractsQuery, GetContractsQueryVariables>(GetContractsDocument, options)
}
export function useGetContractsSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetContractsQuery, GetContractsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetContractsQuery, GetContractsQueryVariables>(GetContractsDocument, options)
}
export type GetContractsQueryHookResult = ReturnType<typeof useGetContractsQuery>
export type GetContractsLazyQueryHookResult = ReturnType<typeof useGetContractsLazyQuery>
export type GetContractsSuspenseQueryHookResult = ReturnType<typeof useGetContractsSuspenseQuery>
export type GetContractsQueryResult = Apollo.QueryResult<GetContractsQuery, GetContractsQueryVariables>
