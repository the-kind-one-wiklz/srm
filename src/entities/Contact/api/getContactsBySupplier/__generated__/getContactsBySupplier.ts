/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetContactsBySupplierFragment = {
  __typename?: 'SrmContactPerson'
  id: string
  name: string
  jobTitle?: string | null
  comments?: string | null
  email?: string | null
  phone?: string | null
}

export type GetContactsBySupplierQueryVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
}>

export type GetContactsBySupplierQuery = {
  __typename?: 'Query'
  srmSupplierContacts: Array<{
    __typename?: 'SrmContactPerson'
    id: string
    name: string
    jobTitle?: string | null
    comments?: string | null
    email?: string | null
    phone?: string | null
  }>
}

export const GetContactsBySupplierFragmentDoc = gql`
  fragment getContactsBySupplier on SrmContactPerson {
    id
    name
    jobTitle
    comments
    email
    phone
  }
`
export const GetContactsBySupplierDocument = gql`
  query getContactsBySupplier($id: UUID!) {
    srmSupplierContacts(id: $id) {
      ...getContactsBySupplier
    }
  }
  ${GetContactsBySupplierFragmentDoc}
`

/**
 * __useGetContactsBySupplierQuery__
 *
 * To run a query within a React component, call `useGetContactsBySupplierQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetContactsBySupplierQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetContactsBySupplierQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetContactsBySupplierQuery(
  baseOptions: Apollo.QueryHookOptions<GetContactsBySupplierQuery, GetContactsBySupplierQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetContactsBySupplierQuery, GetContactsBySupplierQueryVariables>(
    GetContactsBySupplierDocument,
    options,
  )
}
export function useGetContactsBySupplierLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetContactsBySupplierQuery, GetContactsBySupplierQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetContactsBySupplierQuery, GetContactsBySupplierQueryVariables>(
    GetContactsBySupplierDocument,
    options,
  )
}
export function useGetContactsBySupplierSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetContactsBySupplierQuery, GetContactsBySupplierQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetContactsBySupplierQuery, GetContactsBySupplierQueryVariables>(
    GetContactsBySupplierDocument,
    options,
  )
}
export type GetContactsBySupplierQueryHookResult = ReturnType<typeof useGetContactsBySupplierQuery>
export type GetContactsBySupplierLazyQueryHookResult = ReturnType<typeof useGetContactsBySupplierLazyQuery>
export type GetContactsBySupplierSuspenseQueryHookResult = ReturnType<typeof useGetContactsBySupplierSuspenseQuery>
export type GetContactsBySupplierQueryResult = Apollo.QueryResult<
  GetContactsBySupplierQuery,
  GetContactsBySupplierQueryVariables
>
