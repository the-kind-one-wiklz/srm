/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetUserFragment = {
  __typename?: 'SrmExtendedUser'
  id: string
  email: string
  firstName: string
  middleName?: string | null
  lastName: string
  roleCode: Types.SrmUserRoleCode
  statusCode: Types.SrmUserStatusCode
  productCategories: Array<{ __typename?: 'SrmProductCategory'; id: string; name: string }>
}

export type GetUserQueryVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
}>

export type GetUserQuery = {
  __typename?: 'Query'
  srmUser: {
    __typename?: 'SrmExtendedUser'
    id: string
    email: string
    firstName: string
    middleName?: string | null
    lastName: string
    roleCode: Types.SrmUserRoleCode
    statusCode: Types.SrmUserStatusCode
    productCategories: Array<{ __typename?: 'SrmProductCategory'; id: string; name: string }>
  }
}

export const GetUserFragmentDoc = gql`
  fragment getUser on SrmExtendedUser {
    id
    email
    firstName
    middleName
    lastName
    roleCode
    statusCode
    productCategories {
      id
      name
    }
  }
`
export const GetUserDocument = gql`
  query getUser($id: UUID!) {
    srmUser(id: $id) {
      ...getUser
    }
  }
  ${GetUserFragmentDoc}
`

/**
 * __useGetUserQuery__
 *
 * To run a query within a React component, call `useGetUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUserQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetUserQuery(baseOptions: Apollo.QueryHookOptions<GetUserQuery, GetUserQueryVariables>) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetUserQuery, GetUserQueryVariables>(GetUserDocument, options)
}
export function useGetUserLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUserQuery, GetUserQueryVariables>) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetUserQuery, GetUserQueryVariables>(GetUserDocument, options)
}
export function useGetUserSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetUserQuery, GetUserQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetUserQuery, GetUserQueryVariables>(GetUserDocument, options)
}
export type GetUserQueryHookResult = ReturnType<typeof useGetUserQuery>
export type GetUserLazyQueryHookResult = ReturnType<typeof useGetUserLazyQuery>
export type GetUserSuspenseQueryHookResult = ReturnType<typeof useGetUserSuspenseQuery>
export type GetUserQueryResult = Apollo.QueryResult<GetUserQuery, GetUserQueryVariables>
