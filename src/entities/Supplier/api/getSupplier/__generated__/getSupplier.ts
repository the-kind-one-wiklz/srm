/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetSupplierFragment = {
  __typename?: 'SrmSupplier'
  legalName: string
  name: string
  id: string
  kpp?: string | null
  enterpriseNumber?: string | null
  legalAddress?: string | null
  edoFrom?: string | null
  ediFrom?: string | null
  isManualPriceListsImportForbidden: boolean
  categoryManager?: { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string } | null
  productCategories: Array<{ __typename?: 'SrmProductCategory'; name: string }>
}

export type GetSupplierQueryVariables = Types.Exact<{
  ids?: Types.InputMaybe<Array<Types.Scalars['UUID']['input']> | Types.Scalars['UUID']['input']>
  withActiveContracts: Types.Scalars['Boolean']['input']
}>

export type GetSupplierQuery = {
  __typename?: 'Query'
  srmSuppliers: {
    __typename?: 'SrmSupplierConnection'
    edges?: Array<{
      __typename?: 'SrmSupplierEdge'
      node?: {
        __typename?: 'SrmSupplier'
        legalName: string
        name: string
        id: string
        kpp?: string | null
        enterpriseNumber?: string | null
        legalAddress?: string | null
        edoFrom?: string | null
        ediFrom?: string | null
        isManualPriceListsImportForbidden: boolean
        categoryManager?: { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string } | null
        productCategories: Array<{ __typename?: 'SrmProductCategory'; name: string }>
      } | null
    } | null> | null
  }
  srmContracts?: { __typename?: 'SrmContractConnection'; totalCount: number }
}

export const GetSupplierFragmentDoc = gql`
  fragment getSupplier on SrmSupplier {
    legalName
    name
    id
    kpp
    enterpriseNumber
    legalAddress
    edoFrom
    ediFrom
    categoryManager {
      id
      firstName
      lastName
    }
    productCategories {
      name
    }
    isManualPriceListsImportForbidden
  }
`
export const GetSupplierDocument = gql`
  query getSupplier($ids: [UUID!], $withActiveContracts: Boolean!) {
    srmSuppliers(filterSet: { ids: $ids }) {
      edges {
        node {
          ...getSupplier
        }
      }
    }
    srmContracts(first: 10, filterSet: { supplierIds: $ids, status: ["active"] }) @include(if: $withActiveContracts) {
      totalCount
    }
  }
  ${GetSupplierFragmentDoc}
`

/**
 * __useGetSupplierQuery__
 *
 * To run a query within a React component, call `useGetSupplierQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetSupplierQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetSupplierQuery({
 *   variables: {
 *      ids: // value for 'ids'
 *      withActiveContracts: // value for 'withActiveContracts'
 *   },
 * });
 */
export function useGetSupplierQuery(baseOptions: Apollo.QueryHookOptions<GetSupplierQuery, GetSupplierQueryVariables>) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetSupplierQuery, GetSupplierQueryVariables>(GetSupplierDocument, options)
}
export function useGetSupplierLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetSupplierQuery, GetSupplierQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetSupplierQuery, GetSupplierQueryVariables>(GetSupplierDocument, options)
}
export function useGetSupplierSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetSupplierQuery, GetSupplierQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetSupplierQuery, GetSupplierQueryVariables>(GetSupplierDocument, options)
}
export type GetSupplierQueryHookResult = ReturnType<typeof useGetSupplierQuery>
export type GetSupplierLazyQueryHookResult = ReturnType<typeof useGetSupplierLazyQuery>
export type GetSupplierSuspenseQueryHookResult = ReturnType<typeof useGetSupplierSuspenseQuery>
export type GetSupplierQueryResult = Apollo.QueryResult<GetSupplierQuery, GetSupplierQueryVariables>
