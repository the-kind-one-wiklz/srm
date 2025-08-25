import { MockedProvider } from '@apollo/client/testing'
import type { NonEmptyArray } from '@ecom-web/react-backoffice-ui'
import type { Meta, StoryFn } from '@storybook/react'

import { SrmDeliverySchemaCode, SrmPriceChangeActionCode, SrmWarningCode } from 'src/__generated__/globalTypes'
import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'
import { getCitiesMock } from 'src/shared/api/getCities/__mocks__/gqlMocks'
import { fetchDarkstoresMock } from 'src/shared/api/getDarkstores/__mocks__/gqlMocks'
import { fetchDistributionCentersMock } from 'src/shared/api/getDistributionCenters/__mocks__/gqlMocks'

import { TEST_USERS } from '../../config/testConsts'

import { PromoPriceCell } from './PromoPriceCell'

export default {
  title: 'widgets/PriceListPositionsTable/PriceCell/PromoPriceCell',
  component: PromoPriceCell,
} as Meta<typeof PromoPriceCell>

const Template: StoryFn<typeof PromoPriceCell> = (props) => (
  <MockedProvider mocks={[getCitiesMock, fetchDarkstoresMock, fetchDistributionCentersMock]}>
    <PromoPriceCell {...props} />
  </MockedProvider>
)

const warnings: PriceListPositionFragment['prices'][number]['warnings'] = [
  {
    code: SrmWarningCode.MISSING_REGULAR_PRICE,
    data: {
      deliverySchemaCode: SrmDeliverySchemaCode.DARKSTORE,
      cities: [{ id: '613ffc8f-75d2-49d3-bc53-80b8624ace4a', name: '00001222', warehousesCount: 2 }],
    },
  },
]

const prices: NonEmptyArray<PriceListPositionFragment['prices'][number]> = [
  {
    __typename: 'SrmPriceListPositionPrice',
    priceListPositionId: '12324',
    price: 1,
    deletedAt: null,
    deletedBy: null,
    priceHistory: [
      {
        createdAt: '2024-05-23T13:12:05Z',
        createdBy: TEST_USERS[0],
        typeCode: SrmPriceChangeActionCode.CREATED,
        value: 320,
        __typename: 'SrmPriceHistoryPosition',
      },
    ],
    warnings: [],
  },
  {
    __typename: 'SrmPriceListPositionPrice',
    priceListPositionId: '12323',
    price: 2,
    deletedAt: null,
    deletedBy: null,
    priceHistory: [],
    warnings: [],
  },
  {
    __typename: 'SrmPriceListPositionPrice',
    priceListPositionId: '12322',
    price: 3,
    deletedAt: null,
    deletedBy: null,
    priceHistory: [],
    warnings: [],
  },
  {
    __typename: 'SrmPriceListPositionPrice',
    priceListPositionId: '12321',
    price: 4,
    deletedAt: null,
    deletedBy: null,
    priceHistory: [],
    warnings: [],
  },
]

export const Default = Template.bind({})
Default.args = {
  prices: [prices[0]],
}

export const WithWarningIcon = Template.bind({})
WithWarningIcon.args = {
  prices: [{ ...prices[0], warnings }],
  isWarningsVisible: true,
}

export const MultipleActualPrices = Template.bind({})
MultipleActualPrices.args = {
  prices,
}

export const SingleActualPriceAndSingleCanceledPrice = Template.bind({})
SingleActualPriceAndSingleCanceledPrice.args = {
  prices: [
    prices[0],
    {
      __typename: 'SrmPriceListPositionPrice',
      priceListPositionId: '12325',
      price: 5,
      deletedAt: '2021-09-02',
      deletedBy: null,
      priceHistory: [],
      warnings: [],
    },
  ],
}

export const SingleActualPriceAndMultipleCanceledPrice = Template.bind({})
SingleActualPriceAndMultipleCanceledPrice.args = {
  prices: [
    prices[0],
    {
      __typename: 'SrmPriceListPositionPrice',
      priceListPositionId: '12325',
      price: 5,
      deletedAt: '2021-09-02',
      deletedBy: null,
      priceHistory: [],
      warnings: [],
    },
    {
      __typename: 'SrmPriceListPositionPrice',
      priceListPositionId: '12326',
      price: 6,
      deletedAt: '2021-09-02',
      deletedBy: null,
      priceHistory: [],
      warnings: [],
    },
  ],
}

export const MultipleActualPriceAndSingleCanceledPrice = Template.bind({})
MultipleActualPriceAndSingleCanceledPrice.args = {
  prices: [
    ...prices,
    {
      __typename: 'SrmPriceListPositionPrice',
      priceListPositionId: '12325',
      price: 5,
      deletedAt: '2021-09-02',
      deletedBy: null,
      priceHistory: [],
      warnings: [],
    },
  ],
}

export const MultipleActualPriceAndMultipleCanceledPrice = Template.bind({})
MultipleActualPriceAndMultipleCanceledPrice.args = {
  prices: [
    ...prices,
    {
      __typename: 'SrmPriceListPositionPrice',
      priceListPositionId: '12325',
      price: 5,
      deletedAt: '2021-09-02',
      deletedBy: null,
      priceHistory: [],
      warnings: [],
    },
    {
      __typename: 'SrmPriceListPositionPrice',
      priceListPositionId: '12326',
      price: 6,
      deletedAt: '2021-09-02',
      deletedBy: null,
      priceHistory: [],
      warnings: [],
    },
  ],
}

export const AllPricesCanceled = Template.bind({})
AllPricesCanceled.args = {
  prices: prices.map((price) => ({ ...price, deletedAt: '2021-09-02' })),
}
