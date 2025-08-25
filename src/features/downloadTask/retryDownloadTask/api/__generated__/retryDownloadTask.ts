/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { DownloadTaskFragmentDoc } from '../../../../../entities/DownloadTask/api/fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type RetryDownloadTaskMutationVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
}>

export type RetryDownloadTaskMutation = {
  __typename?: 'Mutation'
  srmRetryDownloadTask: {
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
  }
}

export const RetryDownloadTaskDocument = gql`
  mutation retryDownloadTask($id: UUID!) {
    srmRetryDownloadTask(id: $id) {
      ...downloadTask
    }
  }
  ${DownloadTaskFragmentDoc}
`
export type RetryDownloadTaskMutationFn = Apollo.MutationFunction<
  RetryDownloadTaskMutation,
  RetryDownloadTaskMutationVariables
>

/**
 * __useRetryDownloadTaskMutation__
 *
 * To run a mutation, you first call `useRetryDownloadTaskMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRetryDownloadTaskMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [retryDownloadTaskMutation, { data, loading, error }] = useRetryDownloadTaskMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRetryDownloadTaskMutation(
  baseOptions?: Apollo.MutationHookOptions<RetryDownloadTaskMutation, RetryDownloadTaskMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<RetryDownloadTaskMutation, RetryDownloadTaskMutationVariables>(
    RetryDownloadTaskDocument,
    options,
  )
}
export type RetryDownloadTaskMutationHookResult = ReturnType<typeof useRetryDownloadTaskMutation>
export type RetryDownloadTaskMutationResult = Apollo.MutationResult<RetryDownloadTaskMutation>
export type RetryDownloadTaskMutationOptions = Apollo.BaseMutationOptions<
  RetryDownloadTaskMutation,
  RetryDownloadTaskMutationVariables
>
