/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../../../../shared/api/fragmentPageInfo/__generated__/fragmentPageInfo'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetSuppliersFragment = {
  __typename?: 'SrmSupplier'
  id: string
  name: string
  enterpriseNumber?: string | null
  categoryManager?: { __typename?: 'SrmUser'; lastName: string; firstName: string } | null
  productCategories: Array<{ __typename?: 'SrmProductCategory'; name: string }>
}

export type GetSuppliersQueryVariables = Types.Exact<{
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  filterSet: Types.SrmSuppliersFilterSetInput
}>

export type GetSuppliersQuery = {
  __typename?: 'Query'
  srmSuppliers: {
    __typename?: 'SrmSupplierConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmSupplierEdge'
      node?: {
        __typename?: 'SrmSupplier'
        id: string
        name: string
        enterpriseNumber?: string | null
        categoryManager?: { __typename?: 'SrmUser'; lastName: string; firstName: string } | null
        productCategories: Array<{ __typename?: 'SrmProductCategory'; name: string }>
      } | null
    } | null> | null
  }
}

export const GetSuppliersFragmentDoc = gql`
  fragment getSuppliers on SrmSupplier {
    id
    name
    enterpriseNumber
    categoryManager {
      lastName
      firstName
    }
    productCategories {
      name
    }
  }
`
export const GetSuppliersDocument = gql`
  query getSuppliers($first: Int, $after: String, $filterSet: SrmSuppliersFilterSetInput!) {
    srmSuppliers(first: $first, after: $after, filterSet: $filterSet) {
      pageInfo {
        ...pageInfo
      }
      totalCount
      edges {
        node {
          ...getSuppliers
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${GetSuppliersFragmentDoc}
`

/**
 * __useGetSuppliersQuery__
 *
 * To run a query within a React component, call `useGetSuppliersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetSuppliersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetSuppliersQuery({
 *   variables: {
 *      first: // value for 'first'
 *      after: // value for 'after'
 *      filterSet: // value for 'filterSet'
 *   },
 * });
 */
export function useGetSuppliersQuery(
  baseOptions: Apollo.QueryHookOptions<GetSuppliersQuery, GetSuppliersQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetSuppliersQuery, GetSuppliersQueryVariables>(GetSuppliersDocument, options)
}
export function useGetSuppliersLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetSuppliersQuery, GetSuppliersQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetSuppliersQuery, GetSuppliersQueryVariables>(GetSuppliersDocument, options)
}
export function useGetSuppliersSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetSuppliersQuery, GetSuppliersQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetSuppliersQuery, GetSuppliersQueryVariables>(GetSuppliersDocument, options)
}
export type GetSuppliersQueryHookResult = ReturnType<typeof useGetSuppliersQuery>
export type GetSuppliersLazyQueryHookResult = ReturnType<typeof useGetSuppliersLazyQuery>
export type GetSuppliersSuspenseQueryHookResult = ReturnType<typeof useGetSuppliersSuspenseQuery>
export type GetSuppliersQueryResult = Apollo.QueryResult<GetSuppliersQuery, GetSuppliersQueryVariables>
