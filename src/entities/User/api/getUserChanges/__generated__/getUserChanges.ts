/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type SrmUserFragment = {
  __typename?: 'SrmUser'
  firstName: string
  lastName: string
  middleName?: string | null
}

export type SrmUserChangesQueryVariables = Types.Exact<{
  userId: Types.Scalars['UUID']['input']
}>

export type SrmUserChangesQuery = {
  __typename?: 'Query'
  srmUserChanges: Array<{
    __typename?: 'SrmUserChangeGroup'
    createdAt: string
    id: string
    updatedAt: string
    changedByUser?: { __typename?: 'SrmUser'; firstName: string; lastName: string; middleName?: string | null } | null
    userChanges: Array<
      | {
          __typename?: 'SrmUserProductCategoryChange'
          id: string
          typeCode: Types.SrmUserProductCategoryChangeTypeCode
          productCategory: { __typename?: 'SrmProductCategory'; id: string; name: string }
        }
      | { __typename?: 'SrmUserRoleChange'; id: string; roleCode: Types.SrmUserRoleCode }
      | { __typename?: 'SrmUserStatusChange'; id: string; statusCode: Types.SrmUserStatusCode }
    >
  }>
}

export const SrmUserFragmentDoc = gql`
  fragment srmUser on SrmUser {
    firstName
    lastName
    middleName
  }
`
export const SrmUserChangesDocument = gql`
  query SrmUserChanges($userId: UUID!) {
    srmUserChanges(userId: $userId) {
      changedByUser {
        ...srmUser
      }
      createdAt
      id
      updatedAt
      userChanges {
        ... on SrmUserProductCategoryChange {
          id
          productCategory {
            id
            name
          }
          typeCode
        }
        ... on SrmUserRoleChange {
          id
          roleCode
        }
        ... on SrmUserStatusChange {
          id
          statusCode
        }
      }
    }
  }
  ${SrmUserFragmentDoc}
`

/**
 * __useSrmUserChangesQuery__
 *
 * To run a query within a React component, call `useSrmUserChangesQuery` and pass it any options that fit your needs.
 * When your component renders, `useSrmUserChangesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSrmUserChangesQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useSrmUserChangesQuery(
  baseOptions: Apollo.QueryHookOptions<SrmUserChangesQuery, SrmUserChangesQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<SrmUserChangesQuery, SrmUserChangesQueryVariables>(SrmUserChangesDocument, options)
}
export function useSrmUserChangesLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<SrmUserChangesQuery, SrmUserChangesQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<SrmUserChangesQuery, SrmUserChangesQueryVariables>(SrmUserChangesDocument, options)
}
export function useSrmUserChangesSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<SrmUserChangesQuery, SrmUserChangesQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<SrmUserChangesQuery, SrmUserChangesQueryVariables>(SrmUserChangesDocument, options)
}
export type SrmUserChangesQueryHookResult = ReturnType<typeof useSrmUserChangesQuery>
export type SrmUserChangesLazyQueryHookResult = ReturnType<typeof useSrmUserChangesLazyQuery>
export type SrmUserChangesSuspenseQueryHookResult = ReturnType<typeof useSrmUserChangesSuspenseQuery>
export type SrmUserChangesQueryResult = Apollo.QueryResult<SrmUserChangesQuery, SrmUserChangesQueryVariables>
