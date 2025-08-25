/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { DownloadTaskFragmentDoc } from '../../../../../../entities/DownloadTask/api/fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ExportPriceListPositionChangesMutationVariables = Types.Exact<{
  filterSet: Types.SrmPriceListsFilterSetInput
}>

export type ExportPriceListPositionChangesMutation = {
  __typename?: 'Mutation'
  srmGeneratePriceListPositionChanges: {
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

export const ExportPriceListPositionChangesDocument = gql`
  mutation exportPriceListPositionChanges($filterSet: SrmPriceListsFilterSetInput!) {
    srmGeneratePriceListPositionChanges(filterSet: $filterSet) {
      ...downloadTask
    }
  }
  ${DownloadTaskFragmentDoc}
`
export type ExportPriceListPositionChangesMutationFn = Apollo.MutationFunction<
  ExportPriceListPositionChangesMutation,
  ExportPriceListPositionChangesMutationVariables
>

/**
 * __useExportPriceListPositionChangesMutation__
 *
 * To run a mutation, you first call `useExportPriceListPositionChangesMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useExportPriceListPositionChangesMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [exportPriceListPositionChangesMutation, { data, loading, error }] = useExportPriceListPositionChangesMutation({
 *   variables: {
 *      filterSet: // value for 'filterSet'
 *   },
 * });
 */
export function useExportPriceListPositionChangesMutation(
  baseOptions?: Apollo.MutationHookOptions<
    ExportPriceListPositionChangesMutation,
    ExportPriceListPositionChangesMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<ExportPriceListPositionChangesMutation, ExportPriceListPositionChangesMutationVariables>(
    ExportPriceListPositionChangesDocument,
    options,
  )
}
export type ExportPriceListPositionChangesMutationHookResult = ReturnType<
  typeof useExportPriceListPositionChangesMutation
>
export type ExportPriceListPositionChangesMutationResult = Apollo.MutationResult<ExportPriceListPositionChangesMutation>
export type ExportPriceListPositionChangesMutationOptions = Apollo.BaseMutationOptions<
  ExportPriceListPositionChangesMutation,
  ExportPriceListPositionChangesMutationVariables
>
