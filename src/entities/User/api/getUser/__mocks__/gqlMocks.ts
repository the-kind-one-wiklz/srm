import type { MockedResponse } from '@apollo/client/testing/core'

import { SrmUserRoleCode, SrmUserStatusCode } from 'src/__generated__/globalTypes'

import { GetUserDocument, type GetUserQuery, type GetUserQueryVariables } from '../__generated__/getUser'

export const fetchUserMock: MockedResponse<GetUserQuery, GetUserQueryVariables> = {
  delay: 1_000,
  maxUsageCount: Number.POSITIVE_INFINITY,
  request: {
    query: GetUserDocument,
  },
  variableMatcher: () => true,
  result: {
    data: {
      srmUser: {
        id: 'test_id',
        email: 'samokat@gmail.ru',
        firstName: 'Мария',
        middleName: 'Викторовеа',
        lastName: 'Петрова',
        roleCode: SrmUserRoleCode.CATEGORY_MANAGER,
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
