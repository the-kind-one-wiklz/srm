/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PageInfoFragmentDoc } from '../../../../../shared/api/fragmentPageInfo/__generated__/fragmentPageInfo'
import { DownloadTaskFragmentDoc } from '../../fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type GetDownloadTasksQueryVariables = Types.Exact<{ [key: string]: never }>

export type GetDownloadTasksQuery = {
  __typename?: 'Query'
  srmDownloadTasks: {
    __typename?: 'SrmDownloadTaskConnection'
    totalCount: number
    pageInfo: { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }
    edges?: Array<{
      __typename?: 'SrmDownloadTaskEdge'
      node?: {
        __typename?: 'SrmDownloadTask'
        id: string
        name: string
        status: Types.SrmDownloadTaskStatus
        fileSize?: number | null
        createdAt: string
        plannedAt: string
        startedAt?: string | null
        finishedAt?: string | null
        failedAt?: string | null
        link?: string | null
        error?: { __typename?: 'SrmError'; code: Types.SrmErrorCode } | null
      } | null
    } | null> | null
  }
}

export const GetDownloadTasksDocument = gql`
  query getDownloadTasks {
    srmDownloadTasks {
      pageInfo {
        ...pageInfo
      }
      totalCount
      edges {
        node {
          ...downloadTask
        }
      }
    }
  }
  ${PageInfoFragmentDoc}
  ${DownloadTaskFragmentDoc}
`

/**
 * __useGetDownloadTasksQuery__
 *
 * To run a query within a React component, call `useGetDownloadTasksQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetDownloadTasksQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetDownloadTasksQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetDownloadTasksQuery(
  baseOptions?: Apollo.QueryHookOptions<GetDownloadTasksQuery, GetDownloadTasksQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<GetDownloadTasksQuery, GetDownloadTasksQueryVariables>(GetDownloadTasksDocument, options)
}
export function useGetDownloadTasksLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<GetDownloadTasksQuery, GetDownloadTasksQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<GetDownloadTasksQuery, GetDownloadTasksQueryVariables>(GetDownloadTasksDocument, options)
}
export function useGetDownloadTasksSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<GetDownloadTasksQuery, GetDownloadTasksQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<GetDownloadTasksQuery, GetDownloadTasksQueryVariables>(
    GetDownloadTasksDocument,
    options,
  )
}
export type GetDownloadTasksQueryHookResult = ReturnType<typeof useGetDownloadTasksQuery>
export type GetDownloadTasksLazyQueryHookResult = ReturnType<typeof useGetDownloadTasksLazyQuery>
export type GetDownloadTasksSuspenseQueryHookResult = ReturnType<typeof useGetDownloadTasksSuspenseQuery>
export type GetDownloadTasksQueryResult = Apollo.QueryResult<GetDownloadTasksQuery, GetDownloadTasksQueryVariables>
