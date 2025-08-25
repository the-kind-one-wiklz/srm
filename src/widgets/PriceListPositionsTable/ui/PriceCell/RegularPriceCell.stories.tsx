import { MockedProvider } from '@apollo/client/testing'
import type { NonEmptyArray } from '@ecom-web/react-backoffice-ui'
import type { Meta, StoryFn } from '@storybook/react'
import { FormProvider, useForm } from 'react-hook-form'

import { SrmDeliverySchemaCode, SrmWarningCode } from 'src/__generated__/globalTypes'
import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'
import { getCitiesMock } from 'src/shared/api/getCities/__mocks__/gqlMocks'
import { fetchDarkstoresMock } from 'src/shared/api/getDarkstores/__mocks__/gqlMocks'
import { fetchDistributionCentersMock } from 'src/shared/api/getDistributionCenters/__mocks__/gqlMocks'

import { RegularPriceCell } from './RegularPriceCell'

const warnings: PriceListPositionFragment['prices'][number]['warnings'] = [
  {
    code: SrmWarningCode.MISSING_REGULAR_PRICE,
    data: {
      deliverySchemaCode: SrmDeliverySchemaCode.DISTRIBUTION_CENTER,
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
    priceHistory: [],
    warnings: [],
  },
]

export default {
  title: 'widgets/PriceListPositionsTable/PriceCell/RegularPriceCell',
  component: RegularPriceCell,
} as Meta<typeof RegularPriceCell>

const Template: StoryFn<typeof RegularPriceCell> = (props) => {
  const formMethods = useForm<PriceListPositionFragment>()

  return (
    <MockedProvider mocks={[getCitiesMock, fetchDarkstoresMock, fetchDistributionCentersMock]}>
      <FormProvider {...formMethods}>
        <RegularPriceCell {...props} />
      </FormProvider>
    </MockedProvider>
  )
}

export const Default = Template.bind({})
Default.args = {
  priceListPositionId: '2',
  prices,
}

export const WithWarningIcon = Template.bind({})
WithWarningIcon.args = {
  priceListPositionId: '2',
  prices: [{ ...prices[0], warnings }],
  isWarningsVisible: true,
}
