import {
  SrmDeliverySchemaCode,
  SrmDistributorCode,
  SrmPriceListSource,
  SrmPriceListStatus,
  SrmPriceListType,
} from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'

export const TEST_PRICE_LIST_DISTRIBUTION_CENTERS: PriceListFragment = {
  id: 'wefwefwf',
  createdAt: '2022-07-18',
  createdBy: {
    id: '014815fd-e273-41b0-90e2-e45827928b26',
    firstName: 'Иван',
    lastName: 'Иванов',
  },
  name: 'Мой прайс-лист',
  status: SrmPriceListStatus.ACTIVE,
  type: SrmPriceListType.REGULAR,
  source: SrmPriceListSource.MANUAL,
  startDate: '2022-07-18',
  activationDate: '2022-07-18',
  statusHistory: [],
  isFutureDateActivation: false,
  hasGeoChanges: true,
  priceListsGeo: {
    cities: [],
    darkstores: [],
    deliverySchemaCode: SrmDeliverySchemaCode.DISTRIBUTION_CENTER,
    distributionCenters: [
      {
        dc: {
          dcCity: {
            id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
          },
          distributorCode: SrmDistributorCode.SMKT,
          id: '00409333-aa85-45b1-a1a4-f3f07c0fff1b',
          supportsTransit: true,
          targetCities: [
            {
              id: '0dc43ef2-c743-4c62-8b2a-f90743d02e9a',
            },
            {
              id: '266cab21-f075-41e7-bdb1-3ebedc49a1f3',
            },
            {
              id: '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7',
            },
            {
              id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
            },
            {
              id: 'f917f6d1-3e66-4d12-a5ca-381048d9c6a7',
            },
            {
              id: '3162fe29-543c-4f1b-aaaa-08140a6f7916',
            },
            {
              id: '82c32426-982a-4654-92ec-f1cbd6be9d45',
            },
            {
              id: 'd798d33f-00ee-4941-9f46-f5f4b84f810b',
            },
            {
              id: '199750fb-1ed2-444e-bc10-0c85f2ac81ff',
            },
            {
              id: 'cded4eb3-3c3e-4dd6-9776-3f726c3b98fa',
            },
          ],
        },
        transitByDc: undefined,
        __typename: 'SrmPriceListsGeoDc',
      },
      {
        dc: {
          dcCity: {
            id: 'a034bb18-a3e8-4f3b-a936-66ddb0ec0fc1',
          },
          distributorCode: SrmDistributorCode.SMKT,
          id: '0f12986b-70e0-46ec-acef-d03385b3b17a',
          supportsTransit: true,
          targetCities: [
            {
              id: 'a034bb18-a3e8-4f3b-a936-66ddb0ec0fc1',
            },
            {
              id: '4be0972a-7a10-4926-a85e-e8bf46dbd9cd',
            },
            {
              id: '3c44397d-3131-411a-b829-c86b0123a497',
            },
            {
              id: '83ac65e4-ecee-4196-a0ca-71e3d0e354e8',
            },
            {
              id: '19c0afed-b435-4c36-a47f-8a0a732fc374',
            },
          ],
        },
        transitByDc: {
          id: '6e555417-68b5-426a-ae81-af525bfb4659',
          dcCity: {
            id: 'efd31898-7035-40e4-87c1-19f53ccfef72',
          },
          __typename: 'SrmTransitDc',
        },
        __typename: 'SrmPriceListsGeoDc',
      },
      {
        dc: {
          dcCity: {
            id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
          },
          distributorCode: SrmDistributorCode.SMKT,
          id: '6b39c2ff-1180-4af3-aee6-574e56b50e75',
          supportsTransit: false,
          targetCities: [
            {
              id: '98ab2468-6754-41dd-a52b-1be050419f46',
            },
            {
              id: '8618f553-e48e-40e0-bc11-e4d75b2e29c8',
            },
            {
              id: '21ab3606-5524-42e7-89c6-32dc63ceea0b',
            },
            {
              id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
            },
          ],
        },
      },
      {
        dc: {
          dcCity: {
            id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
          },
          distributorCode: SrmDistributorCode.MM,
          id: '3f908942-b5d8-4229-bccf-52bebc179c65',
          supportsTransit: false,
          targetCities: [
            {
              id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
            },
          ],
        },
        transitByDc: undefined,
        __typename: 'SrmPriceListsGeoDc',
      },
    ],
  },
  warnings: [],
}

export const TEST_PRICE_LIST_DARKSTORES: PriceListFragment = {
  ...TEST_PRICE_LIST_DISTRIBUTION_CENTERS,
  priceListsGeo: {
    deliverySchemaCode: SrmDeliverySchemaCode.DARKSTORE,
    cities: [{ id: '9753f709-b897-4c86-a5d5-bcdacf5677f5' }],
    darkstores: [{ id: '21e9c0c5-596f-45cf-b94a-c978fbdb8cb0' }],
    distributionCenters: [],
  },
}

export const TEST_PRICE_LIST_INCOMPLETE_DC_COVERAGE: PriceListFragment = {
  ...TEST_PRICE_LIST_DISTRIBUTION_CENTERS,
  priceListsGeo: {
    deliverySchemaCode: SrmDeliverySchemaCode.DISTRIBUTION_CENTER,
    cities: [],
    darkstores: [],
    distributionCenters: [
      {
        dc: {
          dcCity: {
            id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
          },
          distributorCode: SrmDistributorCode.SMKT,
          id: '00409333-aa85-45b1-a1a4-f3f07c0fff1b',
          supportsTransit: true,
          targetCities: [
            {
              id: '0dc43ef2-c743-4c62-8b2a-f90743d02e9a',
            },
            {
              id: '266cab21-f075-41e7-bdb1-3ebedc49a1f3',
            },
            {
              id: '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7',
            },
            {
              id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
            },
            {
              id: 'f917f6d1-3e66-4d12-a5ca-381048d9c6a7',
            },
            {
              id: '3162fe29-543c-4f1b-aaaa-08140a6f7916',
            },
          ],
        },
        transitByDc: undefined,
        __typename: 'SrmPriceListsGeoDc',
      },
      {
        dc: {
          dcCity: {
            id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
          },
          distributorCode: SrmDistributorCode.SMKT,
          id: '6b39c2ff-1180-4af3-aee6-574e56b50e75',
          supportsTransit: false,
          targetCities: [
            {
              id: '98ab2468-6754-41dd-a52b-1be050419f46',
            },
            {
              id: '8618f553-e48e-40e0-bc11-e4d75b2e29c8',
            },
          ],
        },
      },
    ],
  },
}

export const TEST_PRICE_LIST_MPSH: PriceListFragment = {
  ...TEST_PRICE_LIST_DISTRIBUTION_CENTERS,
  source: SrmPriceListSource.MPSH,
  docCreatedAt: '',
  priceListsGeo: {
    deliverySchemaCode: SrmDeliverySchemaCode.DISTRIBUTION_CENTER,
    darkstores: [],
    cities: [],
    distributionCenters: [
      {
        dc: {
          dcCity: {
            id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
          },
          distributorCode: SrmDistributorCode.SMKT,
          id: '00409333-aa85-45b1-a1a4-f3f07c0fff1b',
          supportsTransit: true,
          targetCities: [
            {
              id: '0dc43ef2-c743-4c62-8b2a-f90743d02e9a',
            },
            {
              id: '266cab21-f075-41e7-bdb1-3ebedc49a1f3',
            },
            {
              id: '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7',
            },
            {
              id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
            },
            {
              id: 'f917f6d1-3e66-4d12-a5ca-381048d9c6a7',
            },
            {
              id: '3162fe29-543c-4f1b-aaaa-08140a6f7916',
            },
            {
              id: '82c32426-982a-4654-92ec-f1cbd6be9d45',
            },
            {
              id: 'd798d33f-00ee-4941-9f46-f5f4b84f810b',
            },
            {
              id: '199750fb-1ed2-444e-bc10-0c85f2ac81ff',
            },
            {
              id: 'cded4eb3-3c3e-4dd6-9776-3f726c3b98fa',
            },
          ],
        },
        transitByDc: undefined,
        __typename: 'SrmPriceListsGeoDc',
      },
      {
        dc: {
          dcCity: {
            id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
          },
          distributorCode: SrmDistributorCode.SMKT,
          id: '6b39c2ff-1180-4af3-aee6-574e56b50e75',
          supportsTransit: false,
          targetCities: [
            {
              id: '98ab2468-6754-41dd-a52b-1be050419f46',
            },
            {
              id: '8618f553-e48e-40e0-bc11-e4d75b2e29c8',
            },
            {
              id: '21ab3606-5524-42e7-89c6-32dc63ceea0b',
            },
            {
              id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
            },
          ],
        },
      },
      {
        dc: {
          dcCity: {
            id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
          },
          distributorCode: SrmDistributorCode.MM,
          id: '3f908942-b5d8-4229-bccf-52bebc179c65',
          supportsTransit: false,
          targetCities: [
            {
              id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
            },
          ],
        },
        transitByDc: undefined,
        __typename: 'SrmPriceListsGeoDc',
      },
      {
        dc: {
          dcCity: {
            id: 'c4c73f13-a6fd-4362-a314-5e7e00f0c123',
          },
          distributorCode: SrmDistributorCode.SMKT,
          id: 'c622eeba-8b73-4881-b2bf-c18651c5074d',
          supportsTransit: false,
          targetCities: [
            {
              id: 'c4c73f13-a6fd-4362-a314-5e7e00f0c123',
            },
            {
              id: 'a3e0f579-3ca4-4b56-8ab4-fe0ce71ee30c',
            },
            {
              id: '254bb5af-19f7-4b60-a1d1-89581fd804c6',
            },
          ],
        },
        transitByDc: {
          id: '00409333-aa85-45b1-a1a4-f3f07c0fff1b',
          dcCity: {
            id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
          },
        },
        __typename: 'SrmPriceListsGeoDc',
      },
    ],
  },
}
