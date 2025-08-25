import type { Meta, StoryFn } from '@storybook/react'

import { CopySettingsButton } from './CopySettingsButton'

export default {
  title: 'features/priceList/CopySettingsButton',
  component: CopySettingsButton,
  argTypes: { onSave: { action: 'onSave' } },
} as Meta<typeof CopySettingsButton>

const Template: StoryFn<typeof CopySettingsButton> = (props) => <CopySettingsButton {...props} />

export const Default = Template.bind({})
