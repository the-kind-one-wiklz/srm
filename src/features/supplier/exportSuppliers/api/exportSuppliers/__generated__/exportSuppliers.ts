/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { DownloadTaskFragmentDoc } from '../../../../../../entities/DownloadTask/api/fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ExportSuppliersMutationVariables = Types.Exact<{
  filterSet: Types.SrmSuppliersFilterSetInput
}>

export type ExportSuppliersMutation = {
  __typename?: 'Mutation'
  srmGenerateSuppliers: {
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

export const ExportSuppliersDocument = gql`
  mutation exportSuppliers($filterSet: SrmSuppliersFilterSetInput!) {
    srmGenerateSuppliers(filterSet: $filterSet) {
      ...downloadTask
    }
  }
  ${DownloadTaskFragmentDoc}
`
export type ExportSuppliersMutationFn = Apollo.MutationFunction<
  ExportSuppliersMutation,
  ExportSuppliersMutationVariables
>

/**
 * __useExportSuppliersMutation__
 *
 * To run a mutation, you first call `useExportSuppliersMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useExportSuppliersMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [exportSuppliersMutation, { data, loading, error }] = useExportSuppliersMutation({
 *   variables: {
 *      filterSet: // value for 'filterSet'
 *   },
 * });
 */
export function useExportSuppliersMutation(
  baseOptions?: Apollo.MutationHookOptions<ExportSuppliersMutation, ExportSuppliersMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<ExportSuppliersMutation, ExportSuppliersMutationVariables>(ExportSuppliersDocument, options)
}
export type ExportSuppliersMutationHookResult = ReturnType<typeof useExportSuppliersMutation>
export type ExportSuppliersMutationResult = Apollo.MutationResult<ExportSuppliersMutation>
export type ExportSuppliersMutationOptions = Apollo.BaseMutationOptions<
  ExportSuppliersMutation,
  ExportSuppliersMutationVariables
>
