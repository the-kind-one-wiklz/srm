/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { GetUserFragmentDoc } from '../../../../../entities/User/api/getUser/__generated__/getUser'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type SrmUpdateUserMutationVariables = Types.Exact<{
  id: Types.Scalars['UUID']['input']
  userParams: Types.SrmUpdateUserInput
}>

export type SrmUpdateUserMutation = {
  __typename?: 'Mutation'
  srmUpdateUser: {
    __typename?: 'SrmExtendedUser'
    id: string
    email: string
    firstName: string
    middleName?: string | null
    lastName: string
    roleCode: Types.SrmUserRoleCode
    statusCode: Types.SrmUserStatusCode
    productCategories: Array<{ __typename?: 'SrmProductCategory'; id: string; name: string }>
  }
}

export const SrmUpdateUserDocument = gql`
  mutation SrmUpdateUser($id: UUID!, $userParams: SrmUpdateUserInput!) {
    srmUpdateUser(id: $id, userParams: $userParams) {
      ...getUser
    }
  }
  ${GetUserFragmentDoc}
`
export type SrmUpdateUserMutationFn = Apollo.MutationFunction<SrmUpdateUserMutation, SrmUpdateUserMutationVariables>

/**
 * __useSrmUpdateUserMutation__
 *
 * To run a mutation, you first call `useSrmUpdateUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSrmUpdateUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [srmUpdateUserMutation, { data, loading, error }] = useSrmUpdateUserMutation({
 *   variables: {
 *      id: // value for 'id'
 *      userParams: // value for 'userParams'
 *   },
 * });
 */
export function useSrmUpdateUserMutation(
  baseOptions?: Apollo.MutationHookOptions<SrmUpdateUserMutation, SrmUpdateUserMutationVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useMutation<SrmUpdateUserMutation, SrmUpdateUserMutationVariables>(SrmUpdateUserDocument, options)
}
export type SrmUpdateUserMutationHookResult = ReturnType<typeof useSrmUpdateUserMutation>
export type SrmUpdateUserMutationResult = Apollo.MutationResult<SrmUpdateUserMutation>
export type SrmUpdateUserMutationOptions = Apollo.BaseMutationOptions<
  SrmUpdateUserMutation,
  SrmUpdateUserMutationVariables
>
