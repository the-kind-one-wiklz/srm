import { MockedProvider } from '@apollo/client/testing'
import type { Meta, StoryFn } from '@storybook/react'

import { fetchExtendedUsersMock } from 'src/entities/User/api/getExtendedUsers/__mocks__/gqlMocks'

import { UsersTable } from './UsersTable'

export default {
  title: 'pages/Users/UsersTable',
  component: UsersTable,
  decorators: [
    (Story) => (
      <MockedProvider mocks={[fetchExtendedUsersMock]}>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Story />
        </div>
      </MockedProvider>
    ),
  ],
} as Meta<typeof UsersTable>

const Template: StoryFn<typeof UsersTable> = () => <UsersTable filter={{}} />

export const Default = Template.bind({})
Default.args = {}
