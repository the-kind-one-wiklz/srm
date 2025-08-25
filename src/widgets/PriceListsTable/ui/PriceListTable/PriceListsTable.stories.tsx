import { MockedProvider } from '@apollo/client/testing'
import type { Meta, StoryFn } from '@storybook/react'

import { fetchPriceListsMock } from 'src/entities/PriceList/api/getPriceLists/__mocks__/gqlMocks'
import { getCitiesMock } from 'src/shared/api/getCities/__mocks__/gqlMocks'
import { fetchDarkstoresMock } from 'src/shared/api/getDarkstores/__mocks__/gqlMocks'
import { fetchDistributionCentersMock } from 'src/shared/api/getDistributionCenters/__mocks__/gqlMocks'
import { MockedUserInfoProvider } from 'src/shared/ui/UserInfoContext'

import { PriceListsTable } from './PriceListsTable'

const contractId = '123456789'

export default {
  title: 'entities/PriceLists',
  component: PriceListsTable,
} as Meta<typeof PriceListsTable>

const Template: StoryFn<typeof PriceListsTable> = () => (
  <MockedProvider
    mocks={[fetchPriceListsMock({ contractId }), getCitiesMock, fetchDarkstoresMock, fetchDistributionCentersMock]}
  >
    <MockedUserInfoProvider>
      <PriceListsTable contractId={contractId} generatePriceListLink={() => ''} />
    </MockedUserInfoProvider>
  </MockedProvider>
)

export const Default = Template.bind({})
Default.args = {}
