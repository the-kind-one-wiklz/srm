/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { DownloadTaskFragmentDoc } from '../../../../../../entities/DownloadTask/api/fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ExportCompactPriceListsMutationVariables = Types.Exact<{
  filterSet: Types.SrmPriceListsFilterSetInput
}>

export type ExportCompactPriceListsMutation = {
  __typename?: 'Mutation'
  srmGenerateCompactPriceLists: {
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

export const ExportCompactPriceListsDocument = gql`
  mutation exportCompactPriceLists($filterSet: SrmPriceListsFilterSetInput!) {
    srmGenerateCompactPriceLists(filterSet: $filterSet) {
      ...downloadTask
    }
  }
  ${DownloadTaskFragmentDoc}
`
export type ExportCompactPriceListsMutationFn = Apollo.MutationFunction<
  ExportCompactPriceListsMutation,
  ExportCompactPriceListsMutationVariables
>

/**
 * __useExportCompactPriceListsMutation__
 *
 * To run a mutation, you first call `useExportCompactPriceListsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useExportCompactPriceListsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [exportCompactPriceListsMutation, { data, loading, error }] = useExportCompactPriceListsMutation({
 *   variables: {
 *      filterSet: // value for 'filterSet'
 *   },
 * });
 */
export function useExportCompactPriceListsMutation(
  baseOptions?: Apollo.MutationHookOptions<ExportCompactPriceListsMutation, ExportCompactPriceListsMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<ExportCompactPriceListsMutation, ExportCompactPriceListsMutationVariables>(
    ExportCompactPriceListsDocument,
    options,
  )
}
export type ExportCompactPriceListsMutationHookResult = ReturnType<typeof useExportCompactPriceListsMutation>
export type ExportCompactPriceListsMutationResult = Apollo.MutationResult<ExportCompactPriceListsMutation>
export type ExportCompactPriceListsMutationOptions = Apollo.BaseMutationOptions<
  ExportCompactPriceListsMutation,
  ExportCompactPriceListsMutationVariables
>
