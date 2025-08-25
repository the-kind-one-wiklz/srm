import type { MockedResponse } from '@apollo/client/testing/core'

import { SrmDownloadTaskStatus, SrmErrorCode } from 'src/__generated__/globalTypes'

import { GetDownloadTasksDocument, type GetDownloadTasksQuery } from '../__generated__/getDownloadTasks'

type FetchDownloadTasksMockType = () => MockedResponse<GetDownloadTasksQuery>

export const fetchDownloadTasksMock: FetchDownloadTasksMockType = () => ({
  request: {
    query: GetDownloadTasksDocument,
    variables: {},
  },
  result: {
    data: {
      srmDownloadTasks: {
        pageInfo: { hasNextPage: false, endCursor: 'Mg', __typename: 'PageInfo' },
        totalCount: 6,
        edges: [
          {
            node: {
              id: '982376287396',
              name: 'Прайс-лист (Москва Свежие фрукты и овощи)_Гамма_10.12.2023.xlsx',
              status: SrmDownloadTaskStatus.PENDING,
              createdAt: '2023-11-27T09:53:35Z',
              plannedAt: '2023-11-27T10:00:00Z',
              __typename: 'SrmDownloadTask',
            },
            __typename: 'SrmDownloadTaskEdge',
          },
          {
            node: {
              id: '12124124',
              name: 'Прайс-лист (150)_Клементина_10.12.2023.xlsx',
              status: SrmDownloadTaskStatus.IN_PROGRESS,
              createdAt: '2023-11-27T09:53:35Z',
              plannedAt: '2023-11-27T09:53:35Z',
              startedAt: '2023-11-27T09:58:35Z',
              __typename: 'SrmDownloadTask',
            },
            __typename: 'SrmDownloadTaskEdge',
          },
          {
            node: {
              id: '987896',
              name: 'Прайс-лист (Москва Свежие фрукты и овощи)_Гамма_10.12.2023.xlsx',
              status: SrmDownloadTaskStatus.FINISHED,
              createdAt: '2023-11-27T09:53:35Z',
              plannedAt: '2023-11-27T09:53:35Z',
              finishedAt: '2023-11-27T10:30:35Z',
              link: 'https://images.samokat.ru/original/107635_338002683.jpg',
              fileSize: 2200000,
              __typename: 'SrmDownloadTask',
            },
            __typename: 'SrmDownloadTaskEdge',
          },
          {
            node: {
              id: '45745458',
              name: 'Прайс-лист (Москва Свежие фрукты и овощи)_Гамма_10.12.2023.xlsx',
              status: SrmDownloadTaskStatus.FAILED,
              createdAt: '2023-11-27T09:53:35Z',
              plannedAt: '2023-11-27T09:53:35Z',
              failedAt: '2023-11-27T12:20:35Z',
              __typename: 'SrmDownloadTask',
            },
            __typename: 'SrmDownloadTaskEdge',
          },
          {
            node: {
              id: '12412412',
              name: 'Прайс-листы (150)_Гамма_10.12.2023.xlsx',
              status: SrmDownloadTaskStatus.FAILED,
              createdAt: '2023-11-27T09:53:35Z',
              plannedAt: '2023-11-27T09:53:35Z',
              failedAt: '2023-11-27T12:20:35Z',
              error: {
                code: SrmErrorCode.TOO_MANY_LINES,
              },
              __typename: 'SrmDownloadTask',
            },
            __typename: 'SrmDownloadTaskEdge',
          },
          {
            node: {
              id: '124125',
              name: 'Поставщики.xlsx',
              status: SrmDownloadTaskStatus.CANCELLED,
              createdAt: '2023-11-17T12:15:35Z',
              plannedAt: '2023-11-17T12:15:35Z',
              failedAt: '2023-11-17T12:20:35Z',
              __typename: 'SrmDownloadTask',
            },
            __typename: 'SrmDownloadTaskEdge',
          },
        ],
        __typename: 'SrmDownloadTaskConnection',
      },
    },
  },
})
