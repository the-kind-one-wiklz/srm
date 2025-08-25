/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type UpdateSupplierMutationVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
  supplierParams: Types.SrmSupplierInput
}>

export type UpdateSupplierMutation = { __typename?: 'Mutation'; srmUpdateSupplier: string }

export const UpdateSupplierDocument = gql`
  mutation updateSupplier($id: UUID!, $supplierParams: SrmSupplierInput!) {
    srmUpdateSupplier(id: $id, supplierParams: $supplierParams)
  }
`
export type UpdateSupplierMutationFn = Apollo.MutationFunction<UpdateSupplierMutation, UpdateSupplierMutationVariables>

/**
 * __useUpdateSupplierMutation__
 *
 * To run a mutation, you first call `useUpdateSupplierMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSupplierMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSupplierMutation, { data, loading, error }] = useUpdateSupplierMutation({
 *   variables: {
 *      id: // value for 'id'
 *      supplierParams: // value for 'supplierParams'
 *   },
 * });
 */
export function useUpdateSupplierMutation(
  baseOptions?: Apollo.MutationHookOptions<UpdateSupplierMutation, UpdateSupplierMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<UpdateSupplierMutation, UpdateSupplierMutationVariables>(UpdateSupplierDocument, options)
}
export type UpdateSupplierMutationHookResult = ReturnType<typeof useUpdateSupplierMutation>
export type UpdateSupplierMutationResult = Apollo.MutationResult<UpdateSupplierMutation>
export type UpdateSupplierMutationOptions = Apollo.BaseMutationOptions<
  UpdateSupplierMutation,
  UpdateSupplierMutationVariables
>
