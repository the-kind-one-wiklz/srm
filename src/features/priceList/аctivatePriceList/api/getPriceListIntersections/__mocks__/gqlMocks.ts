import type { MockedResponse } from '@apollo/client/testing/core'
import { generateArray } from '@ecom-web/libs'

import {
  GetPriceListIntersectionsDocument,
  type GetPriceListIntersectionsQuery,
} from '../__generated__/getPriceListIntersections'

type PriceListIntersectionEdge = NonNullable<
  GetPriceListIntersectionsQuery['srmPriceListIntersections']['edges']
>[number]

type FetchPriceListsMockType = (priceListId: string) => MockedResponse<GetPriceListIntersectionsQuery>[]

const TEST_PRICE_LIST_INTERSECTIONS = generateArray<15, PriceListIntersectionEdge>(15, (index) => ({
  node: {
    contractId: '123456',
    priceList: {
      id: `price-list-id-${index + 1}`,
      name: `Прайс-лист - ${index + 1}`,
      __typename: 'SrmPriceList',
    },
    __typename: 'SrmPriceListIntersection',
  },
  __typename: 'SrmPriceListIntersectionEdge',
}))

export const fetchPriceListIntersectionsMock: FetchPriceListsMockType = (priceListId: string) => [
  {
    delay: 1_000,
    request: {
      query: GetPriceListIntersectionsDocument,
      variables: {
        first: 100,
        priceListId,
      },
    },
    result: {
      data: {
        srmPriceListIntersections: {
          pageInfo: { hasNextPage: true, endCursor: 'Mg', __typename: 'PageInfo' },
          totalCount: TEST_PRICE_LIST_INTERSECTIONS.length,
          edges: TEST_PRICE_LIST_INTERSECTIONS.slice(0, 10),
          __typename: 'SrmPriceListIntersectionConnection',
        },
      },
    },
  },
  {
    delay: 1_000,
    request: {
      query: GetPriceListIntersectionsDocument,
      variables: {
        first: 100,
        priceListId,
        after: 'Mg',
      },
    },
    result: {
      data: {
        srmPriceListIntersections: {
          pageInfo: { hasNextPage: false, endCursor: 'Mg', __typename: 'PageInfo' },
          totalCount: TEST_PRICE_LIST_INTERSECTIONS.length,
          edges: TEST_PRICE_LIST_INTERSECTIONS.slice(10),
          __typename: 'SrmPriceListIntersectionConnection',
        },
      },
    },
  },
]
