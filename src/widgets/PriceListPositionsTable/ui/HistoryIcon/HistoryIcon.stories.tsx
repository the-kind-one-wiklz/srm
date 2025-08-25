import type { Meta, StoryFn } from '@storybook/react'

import { SrmPriceChangeActionCode } from 'src/__generated__/globalTypes'
import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'

import { TEST_USERS } from '../../config/testConsts'

import { HistoryIcon } from './HistoryIcon'

export default {
  title: 'widgets/PriceListPositionsTable/HistoryIcon',
  component: HistoryIcon,
} as Meta<typeof HistoryIcon>

const Template: StoryFn<typeof HistoryIcon> = (props) => <HistoryIcon {...props} />

const defaultPrice: PriceListPositionFragment['prices'][number] = {
  __typename: 'SrmPriceListPositionPrice',
  priceListPositionId: '12324',
  price: 190.65,
  deletedBy: null,
  deletedAt: null,
  priceHistory: [],
  warnings: [],
}

export const Default = Template.bind({})
Default.args = {
  prices: [defaultPrice],
}

export const OneChange = Template.bind({})
OneChange.args = {
  prices: [
    {
      ...defaultPrice,
      priceHistory: [
        {
          createdAt: '2024-05-24T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.UPDATED,
          value: 325,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[2],
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 320,
          __typename: 'SrmPriceHistoryPosition',
        },
      ],
    },
  ],
}

export const MoreChanges = Template.bind({})
MoreChanges.args = {
  prices: [
    {
      ...defaultPrice,
      priceHistory: [
        {
          createdAt: '2024-05-24T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.UPDATED,
          value: 320,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.UPDATED,
          value: 330,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T09:01:24Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 321,
          __typename: 'SrmPriceHistoryPosition',
        },
      ],
    },
  ],
}

export const WithRemoveChanges = Template.bind({})
WithRemoveChanges.args = {
  prices: [
    {
      ...defaultPrice,
      deletedAt: '2024-05-23T13:12:05Z',
      deletedBy: TEST_USERS[1],
      priceHistory: [
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CANCELLED,
          value: 320,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T09:01:24Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 321,
          __typename: 'SrmPriceHistoryPosition',
        },
      ],
    },
  ],
}

export const WithRemoveAndMoreChanges = Template.bind({})
WithRemoveAndMoreChanges.args = {
  prices: [
    {
      ...defaultPrice,
      priceHistory: [
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CANCELLED,
          value: 326,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T09:01:24Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.UPDATED,
          value: 326,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T09:01:24Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.UPDATED,
          value: 325,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T09:01:24Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 321,
          __typename: 'SrmPriceHistoryPosition',
        },
      ],
    },
  ],
}

export const WithPromotronChanges = Template.bind({})
WithPromotronChanges.args = {
  isPromoImport: true,
  prices: [
    {
      ...defaultPrice,
      priceListPositionId: '12324',
      price: 190.65,
      priceHistory: [
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.UPDATED,
          value: 500,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T09:01:24Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 500,
          __typename: 'SrmPriceHistoryPosition',
        },
      ],
    },
    {
      ...defaultPrice,
      priceListPositionId: '123245',
      price: 290.65,
      priceHistory: [
        {
          createdAt: '2024-05-25T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.UPDATED,
          value: 350,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T09:01:24Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 300,
          __typename: 'SrmPriceHistoryPosition',
        },
      ],
    },
  ],
}

export const WithPromotronChangesCancelled = Template.bind({})
WithPromotronChangesCancelled.args = {
  isPromoImport: true,
  prices: [
    {
      ...defaultPrice,
      price: 190.65,
      deletedAt: '2021-09-02',
      deletedBy: null,
      priceHistory: [
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CANCELLED,
          value: 320,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[3],
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 320,
          __typename: 'SrmPriceHistoryPosition',
        },
      ],
      warnings: [],
    },
    {
      ...defaultPrice,
      priceListPositionId: '123235',
      price: 1200,
      deletedAt: '2021-09-02',
      deletedBy: null,
      priceHistory: [
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CANCELLED,
          value: 320,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[1],
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 320,
          __typename: 'SrmPriceHistoryPosition',
        },
      ],
      warnings: [],
    },
    {
      __typename: 'SrmPriceListPositionPrice',
      priceListPositionId: '12322',
      price: 1200,
      deletedAt: '2021-09-02',
      deletedBy: null,
      priceHistory: [
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CANCELLED,
          value: 320,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          createdAt: '2024-05-23T09:01:24Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 321,
          __typename: 'SrmPriceHistoryPosition',
        },
      ],
      warnings: [],
    },
    {
      __typename: 'SrmPriceListPositionPrice',
      priceListPositionId: '12321',
      price: 1233,
      deletedBy: null,
      deletedAt: '2021-09-02',
      priceHistory: [
        {
          createdAt: '2024-05-23T13:12:05Z',
          createdBy: TEST_USERS[0],
          typeCode: SrmPriceChangeActionCode.CANCELLED,
          value: 320,
          __typename: 'SrmPriceHistoryPosition',
        },
        {
          __typename: 'SrmPriceHistoryPosition',
          createdAt: '2021-09-01',
          typeCode: SrmPriceChangeActionCode.CREATED,
          value: 1233,
          createdBy: TEST_USERS[2],
        },
      ],
      warnings: [],
    },
  ],
}
