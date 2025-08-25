/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { PriceListFragmentDoc } from '../../../../../../entities/PriceList/api/fragmentPriceList/__generated__/fragmentPriceList'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type SrmActivatePriceListMutationVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
}>

export type SrmActivatePriceListMutation = {
  __typename?: 'Mutation'
  srmActivatePriceList: {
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

export const SrmActivatePriceListDocument = gql`
  mutation SrmActivatePriceList($id: UUID!) {
    srmActivatePriceList(id: $id) {
      ...priceList
    }
  }
  ${PriceListFragmentDoc}
`
export type SrmActivatePriceListMutationFn = Apollo.MutationFunction<
  SrmActivatePriceListMutation,
  SrmActivatePriceListMutationVariables
>

/**
 * __useSrmActivatePriceListMutation__
 *
 * To run a mutation, you first call `useSrmActivatePriceListMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSrmActivatePriceListMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [srmActivatePriceListMutation, { data, loading, error }] = useSrmActivatePriceListMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSrmActivatePriceListMutation(
  baseOptions?: Apollo.MutationHookOptions<SrmActivatePriceListMutation, SrmActivatePriceListMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<SrmActivatePriceListMutation, SrmActivatePriceListMutationVariables>(
    SrmActivatePriceListDocument,
    options,
  )
}
export type SrmActivatePriceListMutationHookResult = ReturnType<typeof useSrmActivatePriceListMutation>
export type SrmActivatePriceListMutationResult = Apollo.MutationResult<SrmActivatePriceListMutation>
export type SrmActivatePriceListMutationOptions = Apollo.BaseMutationOptions<
  SrmActivatePriceListMutation,
  SrmActivatePriceListMutationVariables
>
