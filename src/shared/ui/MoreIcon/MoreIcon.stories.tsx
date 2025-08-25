import type { Meta, StoryFn } from '@storybook/react'

import { MoreIcon } from './MoreIcon'

export default {
  title: 'shared/MoreIcon',
  component: MoreIcon,
} as Meta<typeof MoreIcon>

const Template: StoryFn<typeof MoreIcon> = (props) => <MoreIcon {...props} />

export const Default = Template.bind({})
Default.args = {
  items: ['ООО «Вкусная жизнь»', 'ООО «Мир воды»'],
}

export const ManyItems = Template.bind({})
ManyItems.args = {
  items: [
    'ООО «Вкусная жизнь»',
    'ООО «Мир воды»',
    'ООО «Вкусная жизнь»',
    'ООО «Мир воды»',
    'ООО «Вкусная жизнь»',
    'ООО «Мир воды»',
    'ООО «Вкусная жизнь»',
    'ООО «Мир воды»',
    'ООО «Мир воды»',
    'ООО «Вкусная жизнь»',
    'ООО «Мир воды»',
  ],
}
