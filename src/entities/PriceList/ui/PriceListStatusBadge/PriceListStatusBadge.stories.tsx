import type { Meta, StoryFn } from '@storybook/react'

import { SrmPriceListStatus } from 'src/__generated__/globalTypes'

import { PriceListStatusBadge } from './PriceListStatusBadge'

export default {
  title: 'entities/PriceList/PriceListStatusBadge',
  component: PriceListStatusBadge,
} as Meta<typeof PriceListStatusBadge>

const Template: StoryFn<typeof PriceListStatusBadge> = (props) => <PriceListStatusBadge {...props} />

export const Default = Template.bind({})
Default.args = {
  status: SrmPriceListStatus.ACTIVE,
}
