/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type UpdateManualPriceListsImportPossibilityMutationVariables = Types.Exact<{
  forbid: Types.Scalars['Boolean']['input']
  supplierId: Types.Scalars['UUID']['input']
}>

export type UpdateManualPriceListsImportPossibilityMutation = {
  __typename?: 'Mutation'
  srmUpdateManualPriceListsImportPossibility: {
    __typename?: 'SrmSupplier'
    id: string
    isManualPriceListsImportForbidden: boolean
  }
}

export const UpdateManualPriceListsImportPossibilityDocument = gql`
  mutation updateManualPriceListsImportPossibility($forbid: Boolean!, $supplierId: UUID!) {
    srmUpdateManualPriceListsImportPossibility(forbid: $forbid, supplierId: $supplierId) {
      id
      isManualPriceListsImportForbidden
    }
  }
`
export type UpdateManualPriceListsImportPossibilityMutationFn = Apollo.MutationFunction<
  UpdateManualPriceListsImportPossibilityMutation,
  UpdateManualPriceListsImportPossibilityMutationVariables
>

/**
 * __useUpdateManualPriceListsImportPossibilityMutation__
 *
 * To run a mutation, you first call `useUpdateManualPriceListsImportPossibilityMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateManualPriceListsImportPossibilityMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateManualPriceListsImportPossibilityMutation, { data, loading, error }] = useUpdateManualPriceListsImportPossibilityMutation({
 *   variables: {
 *      forbid: // value for 'forbid'
 *      supplierId: // value for 'supplierId'
 *   },
 * });
 */
export function useUpdateManualPriceListsImportPossibilityMutation(
  baseOptions?: Apollo.MutationHookOptions<
    UpdateManualPriceListsImportPossibilityMutation,
    UpdateManualPriceListsImportPossibilityMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<
    UpdateManualPriceListsImportPossibilityMutation,
    UpdateManualPriceListsImportPossibilityMutationVariables
  >(UpdateManualPriceListsImportPossibilityDocument, options)
}
export type UpdateManualPriceListsImportPossibilityMutationHookResult = ReturnType<
  typeof useUpdateManualPriceListsImportPossibilityMutation
>
export type UpdateManualPriceListsImportPossibilityMutationResult =
  Apollo.MutationResult<UpdateManualPriceListsImportPossibilityMutation>
export type UpdateManualPriceListsImportPossibilityMutationOptions = Apollo.BaseMutationOptions<
  UpdateManualPriceListsImportPossibilityMutation,
  UpdateManualPriceListsImportPossibilityMutationVariables
>
