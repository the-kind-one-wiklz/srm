/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { DownloadTaskFragmentDoc } from '../../../../../../entities/DownloadTask/api/fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ExportContractsMutationVariables = Types.Exact<{
  filterSet: Types.SrmContractsFilterSetInput
}>

export type ExportContractsMutation = {
  __typename?: 'Mutation'
  srmGenerateContracts: {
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

export const ExportContractsDocument = gql`
  mutation exportContracts($filterSet: SrmContractsFilterSetInput!) {
    srmGenerateContracts(filterSet: $filterSet) {
      ...downloadTask
    }
  }
  ${DownloadTaskFragmentDoc}
`
export type ExportContractsMutationFn = Apollo.MutationFunction<
  ExportContractsMutation,
  ExportContractsMutationVariables
>

/**
 * __useExportContractsMutation__
 *
 * To run a mutation, you first call `useExportContractsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useExportContractsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [exportContractsMutation, { data, loading, error }] = useExportContractsMutation({
 *   variables: {
 *      filterSet: // value for 'filterSet'
 *   },
 * });
 */
export function useExportContractsMutation(
  baseOptions?: Apollo.MutationHookOptions<ExportContractsMutation, ExportContractsMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<ExportContractsMutation, ExportContractsMutationVariables>(ExportContractsDocument, options)
}
export type ExportContractsMutationHookResult = ReturnType<typeof useExportContractsMutation>
export type ExportContractsMutationResult = Apollo.MutationResult<ExportContractsMutation>
export type ExportContractsMutationOptions = Apollo.BaseMutationOptions<
  ExportContractsMutation,
  ExportContractsMutationVariables
>
