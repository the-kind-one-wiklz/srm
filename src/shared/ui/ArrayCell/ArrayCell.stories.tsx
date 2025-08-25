import type { Meta, StoryFn } from '@storybook/react'

import { ArrayCell } from './ArrayCell'

export default {
  title: 'shared/ArrayCell',
  component: ArrayCell,
} as Meta<typeof ArrayCell>

const Template: StoryFn<typeof ArrayCell> = (props) => <ArrayCell {...props} />

export const Default = Template.bind({})
Default.args = {
  items: ['Первый элемент в массиве', 'Второй элемент в массиве', 'Третий элемент в массиве'],
}
