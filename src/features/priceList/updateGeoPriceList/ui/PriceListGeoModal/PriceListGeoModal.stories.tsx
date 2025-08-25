import { MockedProvider } from '@apollo/client/testing'
import type { Meta, StoryFn } from '@storybook/react'

import { getCitiesMock } from 'src/shared/api/getCities/__mocks__/gqlMocks'
import { fetchDarkstoresMock } from 'src/shared/api/getDarkstores/__mocks__/gqlMocks'
import { fetchDistributionCentersMock } from 'src/shared/api/getDistributionCenters/__mocks__/gqlMocks'

import {
  TEST_PRICE_LIST_DARKSTORES,
  TEST_PRICE_LIST_DISTRIBUTION_CENTERS,
  TEST_PRICE_LIST_MPSH,
} from '../../config/testConsts'

import { PriceListGeoModal } from './PriceListGeoModal'

export default {
  title: 'widgets/PriceListGeoModal',
  component: PriceListGeoModal,
  args: {
    contractId: '123456',
  },
  argTypes: { onClose: { action: 'onClose' } },
} as Meta<typeof PriceListGeoModal>

const Template: StoryFn<typeof PriceListGeoModal> = (props) => (
  <MockedProvider mocks={[fetchDarkstoresMock, getCitiesMock, fetchDistributionCentersMock]}>
    <PriceListGeoModal {...props} />
  </MockedProvider>
)

export const DistributionCenters = Template.bind({})

DistributionCenters.storyName = 'РЦ'
DistributionCenters.args = {
  priceList: TEST_PRICE_LIST_DISTRIBUTION_CENTERS,
}

export const Darkstores = Template.bind({})

Darkstores.storyName = 'ЦФЗ'
Darkstores.args = {
  priceList: TEST_PRICE_LIST_DARKSTORES,
}

export const MPSH = Template.bind({})

MPSH.storyName = 'МПШ'
MPSH.args = {
  priceList: TEST_PRICE_LIST_MPSH,
}
