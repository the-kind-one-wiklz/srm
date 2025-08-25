import type { Meta, StoryFn } from '@storybook/react'

import { SrmUserStatusCode } from 'src/__generated__/globalTypes'

import { UserStatusBadge } from './UserStatusBadge'

export default {
  title: 'entities/User/UserStatusBadge',
  component: UserStatusBadge,
} as Meta<typeof UserStatusBadge>

const Template: StoryFn<typeof UserStatusBadge> = (props) => <UserStatusBadge {...props} />

export const Default = Template.bind({})
Default.args = {
  status: SrmUserStatusCode.ACTIVE,
}
