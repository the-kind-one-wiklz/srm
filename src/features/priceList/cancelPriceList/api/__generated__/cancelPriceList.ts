/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PriceListFragmentDoc } from '../../../../../entities/PriceList/api/fragmentPriceList/__generated__/fragmentPriceList'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type SrmCancelPriceListMutationVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
}>

export type SrmCancelPriceListMutation = {
  __typename?: 'Mutation'
  srmCancelPriceList: {
    __typename?: 'SrmPriceList'
    id: string
    name: string
    type: Types.SrmPriceListType
    createdAt: string
    docCreatedAt?: string | null
    startDate: string
    endDate?: string | null
    activationDate?: string | null
    isFutureDateActivation: boolean
    hasGeoChanges: boolean
    status?: Types.SrmPriceListStatus | null
    source: Types.SrmPriceListSource
    createdBy?:
      | { __typename?: 'SrmSystemUser'; id: string; name: string }
      | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
      | null
    productCategories?: Array<{ __typename?: 'SrmProductCategory'; name: string }> | null
    priceListsGeo: {
      __typename?: 'SrmPriceListsGeo'
      deliverySchemaCode: Types.SrmDeliverySchemaCode
      cities: Array<{ __typename?: 'SrmCity'; id: string }>
      darkstores: Array<{ __typename?: 'SrmDarkstore'; id: string }>
      distributionCenters: Array<{
        __typename?: 'SrmPriceListsGeoDc'
        dc: {
          __typename?: 'SrmDistributionCenter'
          id: string
          distributorCode: Types.SrmDistributorCode
          supportsTransit: boolean
          dcCity: { __typename?: 'SrmCity'; id: string }
          targetCities?: Array<{ __typename?: 'SrmCity'; id: string }> | null
        }
        transitByDc?: { __typename?: 'SrmTransitDc'; id: string; dcCity: { __typename?: 'SrmCity'; id: string } } | null
      }>
    }
    warnings: Array<{
      __typename?: 'SrmWarning'
      code: Types.SrmWarningCode
      data?:
        | { __typename?: 'SrmForgottenActivation'; potentialActivationDate: string }
        | { __typename?: 'SrmMissingRegularPriceData' }
        | null
    }>
    statusHistory: Array<{
      __typename?: 'SrmPriceListStatusHistoryRecord'
      status: Types.SrmPriceListStatus
      reason?: Types.SrmPriceListStatusChangeReason | null
      createdAt: string
      createdBy?:
        | { __typename?: 'SrmSystemUser'; id: string; name: string }
        | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
        | null
    }>
  }
}

export const SrmCancelPriceListDocument = gql`
  mutation SrmCancelPriceList($id: UUID!) {
    srmCancelPriceList(id: $id) {
      ...priceList
    }
  }
  ${PriceListFragmentDoc}
`
export type SrmCancelPriceListMutationFn = Apollo.MutationFunction<
  SrmCancelPriceListMutation,
  SrmCancelPriceListMutationVariables
>

/**
 * __useSrmCancelPriceListMutation__
 *
 * To run a mutation, you first call `useSrmCancelPriceListMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSrmCancelPriceListMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [srmCancelPriceListMutation, { data, loading, error }] = useSrmCancelPriceListMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSrmCancelPriceListMutation(
  baseOptions?: Apollo.MutationHookOptions<SrmCancelPriceListMutation, SrmCancelPriceListMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<SrmCancelPriceListMutation, SrmCancelPriceListMutationVariables>(
    SrmCancelPriceListDocument,
    options,
  )
}
export type SrmCancelPriceListMutationHookResult = ReturnType<typeof useSrmCancelPriceListMutation>
export type SrmCancelPriceListMutationResult = Apollo.MutationResult<SrmCancelPriceListMutation>
export type SrmCancelPriceListMutationOptions = Apollo.BaseMutationOptions<
  SrmCancelPriceListMutation,
  SrmCancelPriceListMutationVariables
>
