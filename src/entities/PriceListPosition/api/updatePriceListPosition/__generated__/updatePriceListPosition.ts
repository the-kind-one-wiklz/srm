/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PriceListPositionFragmentDoc } from '../../fragmentPriceListPosition/__generated__/fragmentPriceListPosition'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type UpdatePriceListPositionMutationVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
  purchasePrice: Types.Scalars['Float']['input']
}>

export type UpdatePriceListPositionMutation = {
  __typename?: 'Mutation'
  srmUpdatePriceListPosition: {
    __typename?: 'SrmPriceListPosition'
    prices: Array<{
      __typename?: 'SrmPriceListPositionPrice'
      priceListPositionId: string
      price: number
      deletedAt?: string | null
      deletedBy?:
        | { __typename?: 'SrmSystemUser'; id: string; name: string }
        | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
        | null
      priceHistory: Array<{
        __typename?: 'SrmPriceHistoryPosition'
        createdAt: string
        typeCode: Types.SrmPriceChangeActionCode
        value: number
        createdBy?:
          | { __typename?: 'SrmSystemUser'; id: string; name: string }
          | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
          | null
      }>
      warnings: Array<{
        __typename?: 'SrmWarning'
        code: Types.SrmWarningCode
        data?:
          | { __typename?: 'SrmForgottenActivation' }
          | {
              __typename?: 'SrmMissingRegularPriceData'
              deliverySchemaCode: Types.SrmDeliverySchemaCode
              cities: Array<{
                __typename?: 'SrmMissingRegularPriceCity'
                id: string
                name: string
                warehousesCount?: number | null
              }>
            }
          | null
      }>
    }>
    product: {
      __typename?: 'SrmProduct'
      id: string
      name: string
      manufacturer?: { __typename?: 'SrmManufacturer'; name: string } | null
    }
  }
}

export const UpdatePriceListPositionDocument = gql`
  mutation updatePriceListPosition($id: UUID!, $purchasePrice: Float!) {
    srmUpdatePriceListPosition(id: $id, purchasePrice: $purchasePrice) {
      ...priceListPosition
    }
  }
  ${PriceListPositionFragmentDoc}
`
export type UpdatePriceListPositionMutationFn = Apollo.MutationFunction<
  UpdatePriceListPositionMutation,
  UpdatePriceListPositionMutationVariables
>

/**
 * __useUpdatePriceListPositionMutation__
 *
 * To run a mutation, you first call `useUpdatePriceListPositionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatePriceListPositionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatePriceListPositionMutation, { data, loading, error }] = useUpdatePriceListPositionMutation({
 *   variables: {
 *      id: // value for 'id'
 *      purchasePrice: // value for 'purchasePrice'
 *   },
 * });
 */
export function useUpdatePriceListPositionMutation(
  baseOptions?: Apollo.MutationHookOptions<UpdatePriceListPositionMutation, UpdatePriceListPositionMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<UpdatePriceListPositionMutation, UpdatePriceListPositionMutationVariables>(
    UpdatePriceListPositionDocument,
    options,
  )
}
export type UpdatePriceListPositionMutationHookResult = ReturnType<typeof useUpdatePriceListPositionMutation>
export type UpdatePriceListPositionMutationResult = Apollo.MutationResult<UpdatePriceListPositionMutation>
export type UpdatePriceListPositionMutationOptions = Apollo.BaseMutationOptions<
  UpdatePriceListPositionMutation,
  UpdatePriceListPositionMutationVariables
>
