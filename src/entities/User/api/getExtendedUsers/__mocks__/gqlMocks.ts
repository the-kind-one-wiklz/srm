import type { MockedResponse } from '@apollo/client/testing/core'

import { SrmUserRoleCode, SrmUserStatusCode } from 'src/__generated__/globalTypes'

import {
  GetExtendedUsersDocument,
  type GetExtendedUsersQuery,
  type GetExtendedUsersQueryVariables,
} from '../__generated__/getExtendedUsers'

export const fetchExtendedUsersMock: MockedResponse<GetExtendedUsersQuery, GetExtendedUsersQueryVariables> = {
  delay: 1_000,
  maxUsageCount: Number.POSITIVE_INFINITY,
  request: {
    query: GetExtendedUsersDocument,
  },
  variableMatcher: () => true,
  result: {
    data: {
      srmExtendedUsers: {
        pageInfo: { hasNextPage: false, endCursor: 'Mg', __typename: 'PageInfo' },
        totalCount: 7,
        edges: [
          {
            node: {
              createdAt: '2024-08-26',
              id: '0f94a366-7d96-40a1-b4fa-a082eaf2808b',
              email: 'ivanov@mail.com',
              firstName: 'Алексей',
              lastName: 'Иванов',
              middleName: 'Сергеевич',
              productCategories: [
                {
                  id: '7904b72a-91b9-4371-9de2-1192b36c88bc',
                  name: 'Кулинария',
                },
              ],
              statusCode: SrmUserStatusCode.INACTIVE,
              roleCode: SrmUserRoleCode.VIEWER,
              __typename: 'SrmExtendedUser',
            },
            __typename: 'SrmExtendedUserEdge',
          },
          {
            node: {
              createdAt: '2024-09-05',
              id: 'bc907be3-0508-4bd1-83f6-35659dd6ebe2',
              email: 'yaroslav@mail.com',
              firstName: 'Ярослав',
              lastName: 'Верхнекаменногорский',
              middleName: 'Ильич',
              productCategories: [
                {
                  id: '7904b72a-91b9-4371-9de2-1192b36c88bc',
                  name: 'Кулинария',
                },
                {
                  id: 'd26ce2e0-5085-496e-811f-c01796a20d84',
                  name: 'Одежда',
                },
              ],
              statusCode: SrmUserStatusCode.ACTIVE,
              roleCode: SrmUserRoleCode.CATEGORY_MANAGER,
              __typename: 'SrmExtendedUser',
            },
            __typename: 'SrmExtendedUserEdge',
          },
          {
            node: {
              createdAt: '2024-05-15',
              id: '9a32c52d-e244-4e78-92ef-b65abcc5fd7f',
              email: 'petrova@mail.com',
              firstName: 'Мария',
              lastName: 'Петрова',
              middleName: 'Викторовна',
              productCategories: [],
              statusCode: SrmUserStatusCode.ACTIVE,
              roleCode: SrmUserRoleCode.LIMITED_VIEWER,
              __typename: 'SrmExtendedUser',
            },
            __typename: 'SrmExtendedUserEdge',
          },
          {
            node: {
              createdAt: '2023-02-01',
              id: '7a0647cb-b700-4e79-bc2d-6aacf02c9db7',
              email: 'smirnov@mail.com',
              firstName: 'Дмитрий',
              lastName: 'Смирнов',
              middleName: 'Александрович',
              productCategories: [
                {
                  id: '7904b72a-91b9-4371-9de2-1192b36c88bc',
                  name: 'Кулинария',
                },
                {
                  id: 'd26ce2e0-5085-496e-811f-c01796a20d84',
                  name: 'Одежда',
                },
              ],
              statusCode: SrmUserStatusCode.ACTIVE,
              roleCode: SrmUserRoleCode.OPERATIONAL_CONTROLLING,
              __typename: 'SrmExtendedUser',
            },
            __typename: 'SrmExtendedUserEdge',
          },
          {
            node: {
              createdAt: '2023-02-01',
              id: 'a4b9aa11-00f9-44c0-bf4c-c2e075475732',
              email: 'olga@mail.com',
              firstName: 'Ольга',
              lastName: 'Кузнецова',
              middleName: 'Игоревна',
              productCategories: [
                {
                  id: '49f2798b-3b41-4b4c-9c4c-d8db74d493a2',
                  name: 'Обувь',
                },
              ],
              statusCode: SrmUserStatusCode.ACTIVE,
              roleCode: SrmUserRoleCode.CATEGORY_DIRECTOR,
              __typename: 'SrmExtendedUser',
            },
            __typename: 'SrmExtendedUserEdge',
          },
          {
            node: {
              createdAt: '2022-10-07',
              id: '7486fc51-1e91-4c60-b9c3-0aac324cc51c',
              email: 'sokolov@mail.com',
              firstName: 'Михаил',
              lastName: 'Соколов',
              middleName: 'Андреевич',
              productCategories: [
                {
                  id: '49f2798b-3b41-4b4c-9c4c-d8db74d493a2',
                  name: 'Обувь',
                },
                {
                  id: '7904b72a-91b9-4371-9de2-1192b36c88bc',
                  name: 'Кулинария',
                },
                {
                  id: 'd26ce2e0-5085-496e-811f-c01796a20d84',
                  name: 'Одежда',
                },
              ],
              statusCode: SrmUserStatusCode.ACTIVE,
              roleCode: SrmUserRoleCode.SUPERVISOR,
              __typename: 'SrmExtendedUser',
            },
            __typename: 'SrmExtendedUserEdge',
          },
          {
            node: {
              createdAt: '2022-11-24',
              id: '8752a6be-ceb2-47fa-a222-85d79511f001',
              email: 'volkov@mail.com',
              firstName: 'Михаил',
              lastName: 'Волков',
              middleName: 'Андреевич',
              productCategories: [],
              statusCode: SrmUserStatusCode.ACTIVE,
              roleCode: SrmUserRoleCode.SUPPORT,
              __typename: 'SrmExtendedUser',
            },
            __typename: 'SrmExtendedUserEdge',
          },
        ],
        __typename: 'SrmExtendedUserConnection',
      },
    },
  },
}
