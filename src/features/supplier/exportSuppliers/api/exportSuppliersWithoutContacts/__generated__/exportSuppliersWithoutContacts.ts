/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { DownloadTaskFragmentDoc } from '../../../../../../entities/DownloadTask/api/fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ExportSuppliersWithoutContactsMutationVariables = Types.Exact<{
  filterSet: Types.SrmSuppliersFilterSetInput
}>

export type ExportSuppliersWithoutContactsMutation = {
  __typename?: 'Mutation'
  srmGenerateSuppliersWithoutContacts: {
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

export const ExportSuppliersWithoutContactsDocument = gql`
  mutation exportSuppliersWithoutContacts($filterSet: SrmSuppliersFilterSetInput!) {
    srmGenerateSuppliersWithoutContacts(filterSet: $filterSet) {
      ...downloadTask
    }
  }
  ${DownloadTaskFragmentDoc}
`
export type ExportSuppliersWithoutContactsMutationFn = Apollo.MutationFunction<
  ExportSuppliersWithoutContactsMutation,
  ExportSuppliersWithoutContactsMutationVariables
>

/**
 * __useExportSuppliersWithoutContactsMutation__
 *
 * To run a mutation, you first call `useExportSuppliersWithoutContactsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useExportSuppliersWithoutContactsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [exportSuppliersWithoutContactsMutation, { data, loading, error }] = useExportSuppliersWithoutContactsMutation({
 *   variables: {
 *      filterSet: // value for 'filterSet'
 *   },
 * });
 */
export function useExportSuppliersWithoutContactsMutation(
  baseOptions?: Apollo.MutationHookOptions<
    ExportSuppliersWithoutContactsMutation,
    ExportSuppliersWithoutContactsMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<ExportSuppliersWithoutContactsMutation, ExportSuppliersWithoutContactsMutationVariables>(
    ExportSuppliersWithoutContactsDocument,
    options,
  )
}
export type ExportSuppliersWithoutContactsMutationHookResult = ReturnType<
  typeof useExportSuppliersWithoutContactsMutation
>
export type ExportSuppliersWithoutContactsMutationResult = Apollo.MutationResult<ExportSuppliersWithoutContactsMutation>
export type ExportSuppliersWithoutContactsMutationOptions = Apollo.BaseMutationOptions<
  ExportSuppliersWithoutContactsMutation,
  ExportSuppliersWithoutContactsMutationVariables
>
