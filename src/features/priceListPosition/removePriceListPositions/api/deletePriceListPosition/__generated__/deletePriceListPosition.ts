/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type DeletePriceListPositionMutationVariables = Types.Exact<{
  ids: Array<Types.Scalars['UUID']['input']> | Types.Scalars['UUID']['input']
  isAllowStatusChange: Types.Scalars['Boolean']['input']
}>

export type DeletePriceListPositionMutation = { __typename?: 'Mutation'; srmDeletePriceListPosition: boolean }

export const DeletePriceListPositionDocument = gql`
  mutation deletePriceListPosition($ids: [UUID!]!, $isAllowStatusChange: Boolean!) {
    srmDeletePriceListPosition(ids: $ids, isAllowStatusChange: $isAllowStatusChange)
  }
`
export type DeletePriceListPositionMutationFn = Apollo.MutationFunction<
  DeletePriceListPositionMutation,
  DeletePriceListPositionMutationVariables
>

/**
 * __useDeletePriceListPositionMutation__
 *
 * To run a mutation, you first call `useDeletePriceListPositionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeletePriceListPositionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deletePriceListPositionMutation, { data, loading, error }] = useDeletePriceListPositionMutation({
 *   variables: {
 *      ids: // value for 'ids'
 *      isAllowStatusChange: // value for 'isAllowStatusChange'
 *   },
 * });
 */
export function useDeletePriceListPositionMutation(
  baseOptions?: Apollo.MutationHookOptions<DeletePriceListPositionMutation, DeletePriceListPositionMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<DeletePriceListPositionMutation, DeletePriceListPositionMutationVariables>(
    DeletePriceListPositionDocument,
    options,
  )
}
export type DeletePriceListPositionMutationHookResult = ReturnType<typeof useDeletePriceListPositionMutation>
export type DeletePriceListPositionMutationResult = Apollo.MutationResult<DeletePriceListPositionMutation>
export type DeletePriceListPositionMutationOptions = Apollo.BaseMutationOptions<
  DeletePriceListPositionMutation,
  DeletePriceListPositionMutationVariables
>
