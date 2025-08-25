import { MockedProvider } from '@apollo/client/testing'
import type { Meta, StoryFn } from '@storybook/react'

import { getCitiesMock } from 'src/shared/api/getCities/__mocks__/gqlMocks'
import { fetchDarkstoresMock } from 'src/shared/api/getDarkstores/__mocks__/gqlMocks'
import { fetchDistributionCentersMock } from 'src/shared/api/getDistributionCenters/__mocks__/gqlMocks'
import { MockedUserInfoProvider } from 'src/shared/ui/UserInfoContext'

import {
  TEST_PRICE_LIST_DARKSTORES,
  TEST_PRICE_LIST_DISTRIBUTION_CENTERS,
  TEST_PRICE_LIST_INCOMPLETE_DC_COVERAGE,
  TEST_PRICE_LIST_MPSH,
} from '../../config/testConsts'

import { PriceListViewGeoModal } from './PriceListViewGeoModal'

const TEST_CONTRACT_ID = '123456'

export default {
  title: 'widgets/PriceListViewGeoModal',
  component: PriceListViewGeoModal,
  args: {
    contractId: TEST_CONTRACT_ID,
  },
  argTypes: { onClose: { action: 'onClose' } },
  decorators: [
    (Story) => (
      <MockedUserInfoProvider>
        <Story />
      </MockedUserInfoProvider>
    ),
  ],
} as Meta<typeof PriceListViewGeoModal>

const Template: StoryFn<typeof PriceListViewGeoModal> = (props) => (
  <MockedProvider mocks={[fetchDarkstoresMock, getCitiesMock, fetchDistributionCentersMock]}>
    <PriceListViewGeoModal {...props} />
  </MockedProvider>
)

export const DistributionCenters = Template.bind({})

DistributionCenters.storyName = 'РЦ'
DistributionCenters.args = {
  priceList: TEST_PRICE_LIST_DISTRIBUTION_CENTERS,
}

export const DistributionCentersIncompleteCoverage = Template.bind({})

DistributionCentersIncompleteCoverage.storyName = 'РЦ с неполным покрытием'
DistributionCentersIncompleteCoverage.args = {
  priceList: TEST_PRICE_LIST_INCOMPLETE_DC_COVERAGE,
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
