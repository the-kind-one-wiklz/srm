/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetContractFragment = {
  __typename?: 'SrmContract'
  endDate?: string | null
  id: string
  name: string
  number?: string | null
  ownBrand: boolean
  vatPayer: boolean
  startDate?: string | null
  status: Types.SrmContractStatus
  hasWarnings: boolean
  priceUpdateFrequency?: string | null
  cities?: Array<{ __typename?: 'SrmCity'; name: string }> | null
  dcCities: {
    __typename?: 'SrmDcCitiesList'
    directCities: Array<{ __typename?: 'SrmCity'; name: string }>
    transitCities: Array<{ __typename?: 'SrmCity'; name: string }>
  }
  productCategories?: Array<{ __typename?: 'SrmProductCategory'; name: string }> | null
  categoryManager?: { __typename?: 'SrmUser'; firstName: string; lastName: string } | null
  supplier: {
    __typename?: 'SrmSupplier'
    id: string
    name: string
    enterpriseNumber?: string | null
    isManualPriceListsImportForbidden: boolean
  }
}

export type GetContractQueryVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
  withContact: Types.Scalars['Boolean']['input']
}>

export type GetContractQuery = {
  __typename?: 'Query'
  srmContract?: {
    __typename?: 'SrmContract'
    endDate?: string | null
    id: string
    name: string
    number?: string | null
    ownBrand: boolean
    vatPayer: boolean
    startDate?: string | null
    status: Types.SrmContractStatus
    hasWarnings: boolean
    priceUpdateFrequency?: string | null
    cities?: Array<{ __typename?: 'SrmCity'; name: string }> | null
    dcCities: {
      __typename?: 'SrmDcCitiesList'
      directCities: Array<{ __typename?: 'SrmCity'; name: string }>
      transitCities: Array<{ __typename?: 'SrmCity'; name: string }>
    }
    productCategories?: Array<{ __typename?: 'SrmProductCategory'; name: string }> | null
    categoryManager?: { __typename?: 'SrmUser'; firstName: string; lastName: string } | null
    supplier: {
      __typename?: 'SrmSupplier'
      id: string
      name: string
      enterpriseNumber?: string | null
      isManualPriceListsImportForbidden: boolean
    }
  } | null
  srmContractContact?: {
    __typename?: 'SrmContactPerson'
    id: string
    email?: string | null
    phone?: string | null
    name: string
  } | null
}

export const GetContractFragmentDoc = gql`
  fragment getContract on SrmContract {
    cities {
      name
    }
    dcCities {
      directCities {
        name
      }
      transitCities {
        name
      }
    }
    endDate
    id
    name
    number
    ownBrand
    vatPayer
    startDate
    status
    productCategories {
      name
    }
    categoryManager {
      firstName
      lastName
    }
    hasWarnings
    supplier {
      id
      name
      enterpriseNumber
      isManualPriceListsImportForbidden
    }
    priceUpdateFrequency
  }
`
export const GetContractDocument = gql`
  query getContract($id: UUID!, $withContact: Boolean!) {
    srmContract(id: $id) {
      ...getContract
    }
    srmContractContact(id: $id) @include(if: $withContact) {
      id
      email
      phone
      name
    }
  }
  ${GetContractFragmentDoc}
`

/**
 * __useGetContractQuery__
 *
 * To run a query within a React component, call `useGetContractQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetContractQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetContractQuery({
 *   variables: {
 *      id: // value for 'id'
 *      withContact: // value for 'withContact'
 *   },
 * });
 */
export function useGetContractQuery(baseOptions: Apollo.QueryHookOptions<GetContractQuery, GetContractQueryVariables>) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetContractQuery, GetContractQueryVariables>(GetContractDocument, options)
}
export function useGetContractLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetContractQuery, GetContractQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetContractQuery, GetContractQueryVariables>(GetContractDocument, options)
}
export function useGetContractSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetContractQuery, GetContractQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetContractQuery, GetContractQueryVariables>(GetContractDocument, options)
}
export type GetContractQueryHookResult = ReturnType<typeof useGetContractQuery>
export type GetContractLazyQueryHookResult = ReturnType<typeof useGetContractLazyQuery>
export type GetContractSuspenseQueryHookResult = ReturnType<typeof useGetContractSuspenseQuery>
export type GetContractQueryResult = Apollo.QueryResult<GetContractQuery, GetContractQueryVariables>
