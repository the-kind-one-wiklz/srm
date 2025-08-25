import type { Meta, StoryFn } from '@storybook/react'

import { PasteSettingsButton } from './PasteSettingsButton'

export default {
  title: 'features/priceList/PasteSettingsButton',
  component: PasteSettingsButton,
  argTypes: { onSelect: { action: 'onSelect' } },
} as Meta<typeof PasteSettingsButton>

const Template: StoryFn<typeof PasteSettingsButton> = (props) => <PasteSettingsButton {...props} />

export const Default = Template.bind({})

Default.args = {
  items: [
    {
      name: 'Моя тестовая настройка',
      createdAt: 1678022212903,
      geoInput: { cities: [], darkstores: [], distributionCenters: [] },
    },
  ],
}
