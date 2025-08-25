/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { DownloadTaskFragmentDoc } from '../../../../../entities/DownloadTask/api/fragmentDownloadTask/__generated__/fragmentDownloadTask'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ExportPriceListGeoChangesMutationVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
}>

export type ExportPriceListGeoChangesMutation = {
  __typename?: 'Mutation'
  srmGeneratePriceListGeoHistory: {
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

export const ExportPriceListGeoChangesDocument = gql`
  mutation exportPriceListGeoChanges($id: UUID!) {
    srmGeneratePriceListGeoHistory(id: $id) {
      ...downloadTask
    }
  }
  ${DownloadTaskFragmentDoc}
`
export type ExportPriceListGeoChangesMutationFn = Apollo.MutationFunction<
  ExportPriceListGeoChangesMutation,
  ExportPriceListGeoChangesMutationVariables
>

/**
 * __useExportPriceListGeoChangesMutation__
 *
 * To run a mutation, you first call `useExportPriceListGeoChangesMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useExportPriceListGeoChangesMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [exportPriceListGeoChangesMutation, { data, loading, error }] = useExportPriceListGeoChangesMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useExportPriceListGeoChangesMutation(
  baseOptions?: Apollo.MutationHookOptions<
    ExportPriceListGeoChangesMutation,
    ExportPriceListGeoChangesMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<ExportPriceListGeoChangesMutation, ExportPriceListGeoChangesMutationVariables>(
    ExportPriceListGeoChangesDocument,
    options,
  )
}
export type ExportPriceListGeoChangesMutationHookResult = ReturnType<typeof useExportPriceListGeoChangesMutation>
export type ExportPriceListGeoChangesMutationResult = Apollo.MutationResult<ExportPriceListGeoChangesMutation>
export type ExportPriceListGeoChangesMutationOptions = Apollo.BaseMutationOptions<
  ExportPriceListGeoChangesMutation,
  ExportPriceListGeoChangesMutationVariables
>
