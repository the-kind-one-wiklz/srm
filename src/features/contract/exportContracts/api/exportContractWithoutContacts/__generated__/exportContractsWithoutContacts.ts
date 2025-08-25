/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { DownloadTaskFragmentDoc } from '../../../../../../entities/DownloadTask/api/fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ExportContractsWithoutContactsMutationVariables = Types.Exact<{
  filterSet: Types.SrmContractsFilterSetInput
}>

export type ExportContractsWithoutContactsMutation = {
  __typename?: 'Mutation'
  srmGenerateContractsWithoutContacts: {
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

export const ExportContractsWithoutContactsDocument = gql`
  mutation exportContractsWithoutContacts($filterSet: SrmContractsFilterSetInput!) {
    srmGenerateContractsWithoutContacts(filterSet: $filterSet) {
      ...downloadTask
    }
  }
  ${DownloadTaskFragmentDoc}
`
export type ExportContractsWithoutContactsMutationFn = Apollo.MutationFunction<
  ExportContractsWithoutContactsMutation,
  ExportContractsWithoutContactsMutationVariables
>

/**
 * __useExportContractsWithoutContactsMutation__
 *
 * To run a mutation, you first call `useExportContractsWithoutContactsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useExportContractsWithoutContactsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [exportContractsWithoutContactsMutation, { data, loading, error }] = useExportContractsWithoutContactsMutation({
 *   variables: {
 *      filterSet: // value for 'filterSet'
 *   },
 * });
 */
export function useExportContractsWithoutContactsMutation(
  baseOptions?: Apollo.MutationHookOptions<
    ExportContractsWithoutContactsMutation,
    ExportContractsWithoutContactsMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<ExportContractsWithoutContactsMutation, ExportContractsWithoutContactsMutationVariables>(
    ExportContractsWithoutContactsDocument,
    options,
  )
}
export type ExportContractsWithoutContactsMutationHookResult = ReturnType<
  typeof useExportContractsWithoutContactsMutation
>
export type ExportContractsWithoutContactsMutationResult = Apollo.MutationResult<ExportContractsWithoutContactsMutation>
export type ExportContractsWithoutContactsMutationOptions = Apollo.BaseMutationOptions<
  ExportContractsWithoutContactsMutation,
  ExportContractsWithoutContactsMutationVariables
>
