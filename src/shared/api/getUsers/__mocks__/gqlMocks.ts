import type { MockedResponse } from '@apollo/client/testing/core'

import { GetUsersDocument, type GetUsersQuery } from '../__generated__/getUsers'

export const getUsersMock: MockedResponse<GetUsersQuery> = {
  request: {
    operationName: 'getUsers',
    query: GetUsersDocument,
  },
  result: {
    data: {
      srmUsers: [
        {
          id: '892e24e1-16bc-4ab5-a13f-6bde491d6e6a',
          firstName: 'Иван',
          lastName: 'Иванов',
          __typename: 'SrmUser',
        },
        {
          id: 'df429ffb-d3f0-43e5-b79e-cd59b97f3a0d',
          firstName: 'Павел',
          lastName: 'Смирнов',
          __typename: 'SrmUser',
        },
        {
          id: 'c9b84578-1e3a-4d77-9c77-6e4adc9c4c33',
          firstName: 'Екатерина',
          lastName: 'Петрова',
          __typename: 'SrmUser',
        },
        {
          id: '994ec08e-9cc7-4fa5-94f7-a11f21961ed3',
          firstName: 'Егор',
          lastName: 'Маркелов',
          __typename: 'SrmUser',
        },
        {
          id: '4ebb43cd-2800-4af1-8977-733707bf53a0',
          firstName: 'Дарья',
          lastName: 'Егорова',
          __typename: 'SrmUser',
        },
      ],
    },
  },
}
