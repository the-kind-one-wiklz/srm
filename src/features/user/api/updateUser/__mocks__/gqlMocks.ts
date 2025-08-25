import type { MockedResponse } from '@apollo/client/testing'

import { SrmUserRoleCode, SrmUserStatusCode } from 'src/__generated__/globalTypes'

import {
  SrmUpdateUserDocument,
  type SrmUpdateUserMutation,
  type SrmUpdateUserMutationVariables,
} from '../__generated__/updateUser'

export const updateUserMock: MockedResponse<SrmUpdateUserMutation, SrmUpdateUserMutationVariables> = {
  delay: 1_000,
  maxUsageCount: Number.POSITIVE_INFINITY,
  request: {
    query: SrmUpdateUserDocument,
  },
  variableMatcher: () => true,
  result: {
    data: {
      srmUpdateUser: {
        id: 'test_id',
        email: 'samokat@gmail.ru',
        firstName: 'Мария',
        middleName: 'Викторовеа',
        lastName: 'Петрова',
        roleCode: SrmUserRoleCode.LIMITED_VIEWER,
        statusCode: SrmUserStatusCode.ACTIVE,
        productCategories: [
          {
            id: '9039792e-4ef3-11ed-ae72-08c0eb320147',
            name: 'Автокресла',
          },
        ],
        __typename: 'SrmExtendedUser',
      },
    },
  },
}
