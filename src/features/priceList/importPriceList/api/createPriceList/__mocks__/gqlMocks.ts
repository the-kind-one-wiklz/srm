import type { MockedResponse } from '@apollo/client/testing'

import {
  SrmDeliverySchemaCode,
  SrmPriceListSource,
  SrmPriceListStatus,
  SrmPriceListType,
} from 'src/__generated__/globalTypes'

import {
  ValidationPriceListProductsDocument,
  type ValidationPriceListProductsQuery,
} from '../../validationPriceListProducts/__generated__/validationPriceListProducts'
import { CreatePriceListDocument, type CreatePriceListMutation } from '../__generated__/createPriceList'

const PRODUCT_GUID_MOCK = '3df9aa7d-43ff-49b9-80e0-2915c69d9e87'
export const CONTRACT_ID_MOCK = 'ca704d39-b332-11eb-85ab-1c34dae33151'

export const createPriceListMock: MockedResponse<CreatePriceListMutation> = {
  delay: 1_000,
  maxUsageCount: Number.POSITIVE_INFINITY,
  request: {
    query: CreatePriceListDocument,
  },
  variableMatcher: () => true,
  result: {
    data: {
      srmCreateImportPriceList: {
        id: '66c680b3-42d5-479f-915a-4e98b4bbb756',
        name: 'Прайс-лист Прайс-лист 11.09_1803 ООО_12.09.2024',
        type: SrmPriceListType.REGULAR,
        createdAt: '2024-09-13',
        createdBy: {
          id: '2635719b-7abc-499b-8a82-a38fe4f5d223',
          firstName: 'Скворцов',
          lastName: 'Вячеслав',
          __typename: 'SrmUser',
        },
        startDate: '2024-09-13',
        endDate: null,
        activationDate: null,
        isFutureDateActivation: false,
        hasGeoChanges: false,
        status: SrmPriceListStatus.INACTIVE,
        source: SrmPriceListSource.MANUAL,
        productCategories: [
          {
            name: 'Замороженные полуфабрикаты',
            __typename: 'SrmProductCategory',
          },
        ],
        priceListsGeo: {
          deliverySchemaCode: SrmDeliverySchemaCode.DISTRIBUTION_CENTER,
          cities: [],
          darkstores: [],
          distributionCenters: [],
          __typename: 'SrmPriceListsGeo',
        },
        warnings: [],
        statusHistory: [
          {
            status: SrmPriceListStatus.INACTIVE,
            reason: null,
            createdAt: '2024-09-13T08:08:24Z',
            createdBy: {
              id: '2635719b-7abc-499b-8a82-a38fe4f5d223',
              firstName: 'Скворцов',
              lastName: 'Вячеслав',
              __typename: 'SrmUser',
            },
            __typename: 'SrmPriceListStatusHistoryRecord',
          },
        ],
        __typename: 'SrmPriceList',
      },
    },
  },
}

export const getValidationPriceListProductsMock: MockedResponse<ValidationPriceListProductsQuery> = {
  delay: 1_000,
  maxUsageCount: Number.POSITIVE_INFINITY,
  request: {
    query: ValidationPriceListProductsDocument,
  },
  variableMatcher: () => true,
  result: {
    data: {
      srmValidatePriceListProducts: [
        {
          productGuid: PRODUCT_GUID_MOCK,
          rowNumber: '2',
          isValid: true,
          __typename: 'SrmValidatePriceListProducts',
        },
      ],
    },
  },
}
