/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { DownloadTaskFragmentDoc } from '../../../../../entities/DownloadTask/api/fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type CancelDownloadTaskMutationVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
}>

export type CancelDownloadTaskMutation = {
  __typename?: 'Mutation'
  srmCancelDownloadTask: {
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

export const CancelDownloadTaskDocument = gql`
  mutation cancelDownloadTask($id: UUID!) {
    srmCancelDownloadTask(id: $id) {
      ...downloadTask
    }
  }
  ${DownloadTaskFragmentDoc}
`
export type CancelDownloadTaskMutationFn = Apollo.MutationFunction<
  CancelDownloadTaskMutation,
  CancelDownloadTaskMutationVariables
>

/**
 * __useCancelDownloadTaskMutation__
 *
 * To run a mutation, you first call `useCancelDownloadTaskMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCancelDownloadTaskMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [cancelDownloadTaskMutation, { data, loading, error }] = useCancelDownloadTaskMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useCancelDownloadTaskMutation(
  baseOptions?: Apollo.MutationHookOptions<CancelDownloadTaskMutation, CancelDownloadTaskMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<CancelDownloadTaskMutation, CancelDownloadTaskMutationVariables>(
    CancelDownloadTaskDocument,
    options,
  )
}
export type CancelDownloadTaskMutationHookResult = ReturnType<typeof useCancelDownloadTaskMutation>
export type CancelDownloadTaskMutationResult = Apollo.MutationResult<CancelDownloadTaskMutation>
export type CancelDownloadTaskMutationOptions = Apollo.BaseMutationOptions<
  CancelDownloadTaskMutation,
  CancelDownloadTaskMutationVariables
>
