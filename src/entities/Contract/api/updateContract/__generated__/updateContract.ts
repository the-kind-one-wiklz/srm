/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { GetContractFragmentDoc } from '../../getContract/__generated__/getContract'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type UpdateContractMutationVariables = Types.Exact<{
  contractId: Types.Scalars['UUID']['input']
  contractParams: Types.SrmUpdateContractInput
}>

export type UpdateContractMutation = {
  __typename?: 'Mutation'
  srmUpdateContract: {
    __typename?: 'SrmContract'
    endDate?: string | null
    id: string
    name: string
    number?: string | null
    ownBrand: boolean
    vatPayer: boolean
    startDate?: string | null
    status: Types.SrmContractStatus
    hasWarnings: boolean
    priceUpdateFrequency?: string | null
    cities?: Array<{ __typename?: 'SrmCity'; name: string }> | null
    dcCities: {
      __typename?: 'SrmDcCitiesList'
      directCities: Array<{ __typename?: 'SrmCity'; name: string }>
      transitCities: Array<{ __typename?: 'SrmCity'; name: string }>
    }
    productCategories?: Array<{ __typename?: 'SrmProductCategory'; name: string }> | null
    categoryManager?: { __typename?: 'SrmUser'; firstName: string; lastName: string } | null
    supplier: {
      __typename?: 'SrmSupplier'
      id: string
      name: string
      enterpriseNumber?: string | null
      isManualPriceListsImportForbidden: boolean
    }
  }
}

export const UpdateContractDocument = gql`
  mutation updateContract($contractId: UUID!, $contractParams: SrmUpdateContractInput!) {
    srmUpdateContract(contractId: $contractId, contractParams: $contractParams) {
      ...getContract
    }
  }
  ${GetContractFragmentDoc}
`
export type UpdateContractMutationFn = Apollo.MutationFunction<UpdateContractMutation, UpdateContractMutationVariables>

/**
 * __useUpdateContractMutation__
 *
 * To run a mutation, you first call `useUpdateContractMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateContractMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateContractMutation, { data, loading, error }] = useUpdateContractMutation({
 *   variables: {
 *      contractId: // value for 'contractId'
 *      contractParams: // value for 'contractParams'
 *   },
 * });
 */
export function useUpdateContractMutation(
  baseOptions?: Apollo.MutationHookOptions<UpdateContractMutation, UpdateContractMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<UpdateContractMutation, UpdateContractMutationVariables>(UpdateContractDocument, options)
}
export type UpdateContractMutationHookResult = ReturnType<typeof useUpdateContractMutation>
export type UpdateContractMutationResult = Apollo.MutationResult<UpdateContractMutation>
export type UpdateContractMutationOptions = Apollo.BaseMutationOptions<
  UpdateContractMutation,
  UpdateContractMutationVariables
>
