/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../../../../shared/api/fragmentPageInfo/__generated__/fragmentPageInfo'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ExtendedUserFragment = {
  __typename?: 'SrmExtendedUser'
  id: string
  email: string
  firstName: string
  middleName?: string | null
  lastName: string
  statusCode: Types.SrmUserStatusCode
  roleCode: Types.SrmUserRoleCode
  createdAt: string
  productCategories: Array<{ __typename?: 'SrmProductCategory'; id: string; name: string }>
}

export type GetExtendedUsersQueryVariables = Types.Exact<{
  first?: Types.InputMaybe<Types.Scalars['Int']['input']>
  after?: Types.InputMaybe<Types.Scalars['String']['input']>
  filterSet: Types.SrmExtendedUsersFilterSetInput
  sortBy: Types.SrmSortByExtendedUsersInput
}>

export type GetExtendedUsersQuery = {
  __typename?: 'Query'
  srmExtendedUsers: {
    __typename?: 'SrmExtendedUserConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmExtendedUserEdge'
      node?: {
        __typename?: 'SrmExtendedUser'
        id: string
        email: string
        firstName: string
        middleName?: string | null
        lastName: string
        statusCode: Types.SrmUserStatusCode
        roleCode: Types.SrmUserRoleCode
        createdAt: string
        productCategories: Array<{ __typename?: 'SrmProductCategory'; id: string; name: string }>
      } | null
    } | null> | null
  }
}

export const ExtendedUserFragmentDoc = gql`
  fragment extendedUser on SrmExtendedUser {
    id
    email
    firstName
    middleName
    lastName
    productCategories {
      id
      name
    }
    statusCode
    roleCode
    createdAt
  }
`
export const GetExtendedUsersDocument = gql`
  query getExtendedUsers(
    $first: Int
    $after: String
    $filterSet: SrmExtendedUsersFilterSetInput!
    $sortBy: SrmSortByExtendedUsersInput!
  ) {
    srmExtendedUsers(first: $first, after: $after, filterSet: $filterSet, sortBy: $sortBy) {
      pageInfo {
        ...pageInfo
      }
      totalCount
      edges {
        node {
          ...extendedUser
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${ExtendedUserFragmentDoc}
`

/**
 * __useGetExtendedUsersQuery__
 *
 * To run a query within a React component, call `useGetExtendedUsersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetExtendedUsersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetExtendedUsersQuery({
 *   variables: {
 *      first: // value for 'first'
 *      after: // value for 'after'
 *      filterSet: // value for 'filterSet'
 *      sortBy: // value for 'sortBy'
 *   },
 * });
 */
export function useGetExtendedUsersQuery(
  baseOptions: Apollo.QueryHookOptions<GetExtendedUsersQuery, GetExtendedUsersQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetExtendedUsersQuery, GetExtendedUsersQueryVariables>(GetExtendedUsersDocument, options)
}
export function useGetExtendedUsersLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetExtendedUsersQuery, GetExtendedUsersQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetExtendedUsersQuery, GetExtendedUsersQueryVariables>(GetExtendedUsersDocument, options)
}
export function useGetExtendedUsersSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetExtendedUsersQuery, GetExtendedUsersQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetExtendedUsersQuery, GetExtendedUsersQueryVariables>(
    GetExtendedUsersDocument,
    options,
  )
}
export type GetExtendedUsersQueryHookResult = ReturnType<typeof useGetExtendedUsersQuery>
export type GetExtendedUsersLazyQueryHookResult = ReturnType<typeof useGetExtendedUsersLazyQuery>
export type GetExtendedUsersSuspenseQueryHookResult = ReturnType<typeof useGetExtendedUsersSuspenseQuery>
export type GetExtendedUsersQueryResult = Apollo.QueryResult<GetExtendedUsersQuery, GetExtendedUsersQueryVariables>
