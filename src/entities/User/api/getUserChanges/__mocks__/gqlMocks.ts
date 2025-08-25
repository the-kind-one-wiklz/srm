import type { MockedResponse } from '@apollo/client/testing'

import { SrmUserProductCategoryChangeTypeCode, SrmUserRoleCode, SrmUserStatusCode } from 'src/__generated__/globalTypes'

import {
  SrmUserChangesDocument,
  type SrmUserChangesQuery,
  type SrmUserChangesQueryVariables,
} from '../__generated__/getUserChanges'

export const getUserChangesMock: MockedResponse<SrmUserChangesQuery, SrmUserChangesQueryVariables> = {
  delay: 1_000,
  maxUsageCount: Number.POSITIVE_INFINITY,
  variableMatcher: () => true,
  request: {
    query: SrmUserChangesDocument,
  },
  result: {
    data: {
      srmUserChanges: [
        {
          __typename: 'SrmUserChangeGroup',
          createdAt: '2024-08-26',
          id: '1',
          updatedAt: '2024-08-26',
          changedByUser: {
            __typename: 'SrmUser',
            firstName: 'Мария',
            middleName: 'Викторовеа',
            lastName: 'Петрова',
          },
          userChanges: [
            {
              __typename: 'SrmUserStatusChange',
              id: 'userChanges 1',
              statusCode: SrmUserStatusCode.ACTIVE,
            },
          ],
        },
        {
          __typename: 'SrmUserChangeGroup',
          createdAt: '2024-08-25',
          id: '2',
          updatedAt: '2024-08-25',
          changedByUser: {
            __typename: 'SrmUser',
            firstName: 'Мария',
            middleName: 'Викторовеа',
            lastName: 'Петрова',
          },
          userChanges: [
            {
              __typename: 'SrmUserProductCategoryChange',
              id: 'userChanges 2',
              typeCode: SrmUserProductCategoryChangeTypeCode.CREATED,
              productCategory: {
                __typename: 'SrmProductCategory',
                name: 'Автокресла',
                id: '9039792e-4ef3-11ed-ae72-08c0eb320147',
              },
            },
            {
              __typename: 'SrmUserRoleChange',
              id: 'userChanges 3',
              roleCode: SrmUserRoleCode.VIEWER,
            },
          ],
        },
        {
          __typename: 'SrmUserChangeGroup',
          createdAt: '2024-08-24',
          id: '3',
          updatedAt: '2024-08-24',
          changedByUser: {
            __typename: 'SrmUser',
            firstName: 'Мария',
            middleName: 'Викторовеа',
            lastName: 'Петрова',
          },
          userChanges: [
            {
              __typename: 'SrmUserProductCategoryChange',
              id: 'userChanges 4',
              typeCode: SrmUserProductCategoryChangeTypeCode.DELETED,
              productCategory: {
                __typename: 'SrmProductCategory',
                name: 'Автокресла',
                id: '9039792e-4ef3-11ed-ae72-08c0eb320147',
              },
            },
            {
              __typename: 'SrmUserProductCategoryChange',
              id: 'userChanges 5',
              typeCode: SrmUserProductCategoryChangeTypeCode.CREATED,
              productCategory: {
                __typename: 'SrmProductCategory',
                name: 'Аксессуары для праздника',
                id: '90fb34e4-25b4-11eb-8599-1c34dae33151',
              },
            },
            {
              __typename: 'SrmUserProductCategoryChange',
              id: 'userChanges 6',
              typeCode: SrmUserProductCategoryChangeTypeCode.CREATED,
              productCategory: {
                __typename: 'SrmProductCategory',
                name: 'Аптека',
                id: '2f944d46-4e37-11ed-ae72-08c0eb320147',
              },
            },
          ],
        },
      ],
    },
  },
}
