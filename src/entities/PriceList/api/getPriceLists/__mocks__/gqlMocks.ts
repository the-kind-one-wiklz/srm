import type { MockedResponse } from '@apollo/client/testing/core'

import {
  SrmDeliverySchemaCode,
  SrmDistributorCode,
  SrmPriceListSource,
  SrmPriceListStatus,
  SrmPriceListType,
  SrmWarningCode,
} from 'src/__generated__/globalTypes'

import { GetPriceListsDocument, type GetPriceListsQuery } from '../__generated__/getPriceLists'

type FetchPriceListsMockType = (params: { contractId: string }) => MockedResponse<GetPriceListsQuery>

export const fetchPriceListsMock: FetchPriceListsMockType = ({ contractId }) => ({
  request: {
    query: GetPriceListsDocument,
    variables: {
      filterSet: {
        contractId,
      },
      first: 100,
      sortBy: {},
    },
  },
  result: {
    data: {
      srmPriceLists: {
        pageInfo: { hasNextPage: false, endCursor: 'Mg', __typename: 'PageInfo' },
        totalCount: 4,
        edges: [
          {
            node: {
              createdAt: '2022-07-18',
              createdBy: {
                __typename: 'SrmUser',
                id: '0b790eed-4a6c-4f49-a6a7-c5b9928f04f3',
                firstName: 'Иван',
                lastName: 'Иванов',
              },
              endDate: '2022-07-22',
              id: 'd5c85234-7562-4981-b393-4e45cdb257a5',
              type: SrmPriceListType.REGULAR,
              source: SrmPriceListSource.MANUAL,
              name: 'price list 2.xlsx',
              activationDate: null,
              startDate: '2022-07-19',
              isFutureDateActivation: true,
              hasGeoChanges: true,
              status: SrmPriceListStatus.INACTIVE,
              __typename: 'SrmPriceList',
              productCategories: [],
              priceListsGeo: {
                cities: [],
                darkstores: [
                  {
                    id: 'f977c18f-7b0d-405a-b523-caff023b3233',
                  },
                ],
                deliverySchemaCode: SrmDeliverySchemaCode.DARKSTORE,
                distributionCenters: [],
              },
              warnings: [
                {
                  code: SrmWarningCode.FORGOTTEN_ACTIVATION,
                  data: null,
                },
              ],
              statusHistory: [
                {
                  status: SrmPriceListStatus.INACTIVE,
                  createdAt: '2022-07-18',
                  createdBy: null,
                  reason: null,
                  __typename: 'SrmPriceListStatusHistoryRecord',
                },
              ],
            },
            __typename: 'SrmPriceListEdge',
          },
          {
            node: {
              createdAt: '2022-11-08',
              createdBy: {
                __typename: 'SrmUser',
                id: '0b790eed-4a6c-4f49-a6a7-c5b9928f04f3',
                firstName: 'Иван',
                lastName: 'Иванов',
              },
              endDate: '2022-11-22',
              id: 'adb8a0af-858f-4fd2-845a-efa1da5424a8',
              type: SrmPriceListType.REGULAR,
              source: SrmPriceListSource.MANUAL,
              name: 'price list 2 (2).xlsx',
              activationDate: null,
              startDate: '2022-11-16',
              isFutureDateActivation: true,
              hasGeoChanges: true,
              status: SrmPriceListStatus.INACTIVE,
              __typename: 'SrmPriceList',
              productCategories: [],
              priceListsGeo: {
                cities: [],
                darkstores: [],
                deliverySchemaCode: SrmDeliverySchemaCode.DARKSTORE,
                distributionCenters: [],
              },
              warnings: [],
              statusHistory: [
                {
                  status: SrmPriceListStatus.INACTIVE,
                  createdAt: '2022-11-08',
                  createdBy: null,
                  reason: null,
                  __typename: 'SrmPriceListStatusHistoryRecord',
                },
              ],
            },
            __typename: 'SrmPriceListEdge',
          },
          {
            node: {
              createdAt: '2022-11-08',
              createdBy: {
                __typename: 'SrmUser',
                id: '0b790eed-4a6c-4f49-a6a7-c5b9928f04f3',
                firstName: 'Иван',
                lastName: 'Иванов',
              },
              endDate: '2022-11-22',
              id: 'adb8a0af-858f-4fd2-845a-efa1da5424a9',
              type: SrmPriceListType.REGULAR,
              source: SrmPriceListSource.MANUAL,
              name: 'price list 2 (2).xlsx',
              activationDate: null,
              startDate: '2022-11-16',
              isFutureDateActivation: true,
              hasGeoChanges: true,
              status: SrmPriceListStatus.INACTIVE,
              __typename: 'SrmPriceList',
              productCategories: [],
              priceListsGeo: {
                cities: [],
                darkstores: [],
                deliverySchemaCode: SrmDeliverySchemaCode.DISTRIBUTION_CENTER,
                distributionCenters: [
                  {
                    dc: {
                      dcCity: {
                        id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
                        __typename: 'SrmCity',
                      },
                      id: 'cb60e07c-f00b-4752-b797-e2c31c4b70a4',
                      distributorCode: SrmDistributorCode.SMKT,
                      supportsTransit: false,
                      targetCities: [
                        {
                          id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
                          __typename: 'SrmCity',
                        },
                        {
                          id: 'ae37238f-9342-4607-baac-787dccb29bff',
                          __typename: 'SrmCity',
                        },
                        {
                          id: '21ab3606-5524-42e7-89c6-32dc63ceea0b',
                          __typename: 'SrmCity',
                        },
                      ],
                      __typename: 'SrmDistributionCenter',
                    },
                  },
                  {
                    dc: {
                      dcCity: {
                        id: 'a034bb18-a3e8-4f3b-a936-66ddb0ec0fc1',
                        __typename: 'SrmCity',
                      },
                      id: 'b6a2e10f-43d2-4b3b-8716-717b9c6078e2',
                      distributorCode: SrmDistributorCode.SMKT,
                      supportsTransit: false,
                      targetCities: [
                        {
                          id: 'da1a9dae-f7c5-41fb-98dd-162037ddb866',
                          __typename: 'SrmCity',
                        },
                        {
                          id: 'a034bb18-a3e8-4f3b-a936-66ddb0ec0fc1',
                          __typename: 'SrmCity',
                        },
                      ],
                      __typename: 'SrmDistributionCenter',
                    },
                    transitByDc: {
                      id: '86f4f745-5aad-4f75-9a88-da9d9ac93995',
                      dcCity: {
                        id: 'a034bb18-a3e8-4f3b-a936-66ddb0ec0fc1',
                      },
                    },
                  },
                  {
                    dc: {
                      dcCity: {
                        id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
                        __typename: 'SrmCity',
                      },
                      id: 'ec9f6633-5365-456f-8dab-4b59fe18f4f0',
                      distributorCode: SrmDistributorCode.MM,
                      supportsTransit: false,
                      targetCities: [
                        {
                          id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
                          __typename: 'SrmCity',
                        },
                      ],
                      __typename: 'SrmDistributionCenter',
                    },
                  },
                ],
              },
              warnings: [],
              statusHistory: [
                {
                  status: SrmPriceListStatus.INACTIVE,
                  createdAt: '2022-11-08',
                  createdBy: null,
                  reason: null,
                  __typename: 'SrmPriceListStatusHistoryRecord',
                },
              ],
            },
            __typename: 'SrmPriceListEdge',
          },
          {
            node: {
              createdAt: '2022-11-08',
              createdBy: {
                __typename: 'SrmSystemUser',
                id: '0b790eed-4a6c-4f49-a6a7-c5b9928f04f3',
                name: '1C ДО',
              },
              docCreatedAt: '2022-11-06',
              endDate: '2022-11-22',
              id: '3ce8a5e9-2d06-4f0b-986d-21fd7343ca1b',
              type: SrmPriceListType.REGULAR,
              source: SrmPriceListSource.MPSH,
              name: 'ДД/2/УР-ДД-ЗАК-2020/205',
              activationDate: null,
              startDate: '2022-11-16',
              isFutureDateActivation: true,
              hasGeoChanges: true,
              status: SrmPriceListStatus.AWAITING_APPROVAL,
              __typename: 'SrmPriceList',
              productCategories: [],
              priceListsGeo: {
                cities: [],
                darkstores: [
                  {
                    id: 'f977c18f-7b0d-405a-b523-caff023b3233',
                  },
                ],
                deliverySchemaCode: SrmDeliverySchemaCode.DARKSTORE,
                distributionCenters: [],
              },
              warnings: [],
              statusHistory: [
                {
                  status: SrmPriceListStatus.AWAITING_APPROVAL,
                  createdAt: '2022-11-08',
                  createdBy: null,
                  reason: null,
                  __typename: 'SrmPriceListStatusHistoryRecord',
                },
              ],
            },
            __typename: 'SrmPriceListEdge',
          },
        ],
        __typename: 'SrmPriceListConnection',
      },
    },
  },
})
