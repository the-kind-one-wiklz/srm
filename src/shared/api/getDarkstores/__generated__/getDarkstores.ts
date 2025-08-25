/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type DarkstoreFragment = {
  __typename?: 'SrmDarkstore'
  id: string
  name: string
  warehouseType: Types.SrmWarehouse
  city: { __typename?: 'SrmCity'; id: string }
}

export type SrmDarkstoresQueryVariables = Types.Exact<{ [key: string]: never }>

export type SrmDarkstoresQuery = {
  __typename?: 'Query'
  srmDarkstores: Array<{
    __typename?: 'SrmDarkstore'
    id: string
    name: string
    warehouseType: Types.SrmWarehouse
    city: { __typename?: 'SrmCity'; id: string }
  }>
}

export const DarkstoreFragmentDoc = gql`
  fragment darkstore on SrmDarkstore {
    id
    name
    city {
      id
    }
    warehouseType
  }
`
export const SrmDarkstoresDocument = gql`
  query SrmDarkstores {
    srmDarkstores {
      ...darkstore
    }
  }
  ${DarkstoreFragmentDoc}
`

/**
 * __useSrmDarkstoresQuery__
 *
 * To run a query within a React component, call `useSrmDarkstoresQuery` and pass it any options that fit your needs.
 * When your component renders, `useSrmDarkstoresQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSrmDarkstoresQuery({
 *   variables: {
 *   },
 * });
 */
export function useSrmDarkstoresQuery(
  baseOptions?: Apollo.QueryHookOptions<SrmDarkstoresQuery, SrmDarkstoresQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<SrmDarkstoresQuery, SrmDarkstoresQueryVariables>(SrmDarkstoresDocument, options)
}
export function useSrmDarkstoresLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<SrmDarkstoresQuery, SrmDarkstoresQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<SrmDarkstoresQuery, SrmDarkstoresQueryVariables>(SrmDarkstoresDocument, options)
}
export function useSrmDarkstoresSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<SrmDarkstoresQuery, SrmDarkstoresQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<SrmDarkstoresQuery, SrmDarkstoresQueryVariables>(SrmDarkstoresDocument, options)
}
export type SrmDarkstoresQueryHookResult = ReturnType<typeof useSrmDarkstoresQuery>
export type SrmDarkstoresLazyQueryHookResult = ReturnType<typeof useSrmDarkstoresLazyQuery>
export type SrmDarkstoresSuspenseQueryHookResult = ReturnType<typeof useSrmDarkstoresSuspenseQuery>
export type SrmDarkstoresQueryResult = Apollo.QueryResult<SrmDarkstoresQuery, SrmDarkstoresQueryVariables>
