import type { Meta, StoryFn } from '@storybook/react'

import { SrmContractStatus } from 'src/__generated__/globalTypes'

import { ContractStatusBadge } from './ContractStatusBadge'

export default {
  title: 'entities/Contract/ContractStatusBadge',
  component: ContractStatusBadge,
} as Meta<typeof ContractStatusBadge>

const Template: StoryFn<typeof ContractStatusBadge> = (props) => <ContractStatusBadge {...props} />

export const Default = Template.bind({})
Default.args = {
  status: SrmContractStatus.ACTIVE,
}
