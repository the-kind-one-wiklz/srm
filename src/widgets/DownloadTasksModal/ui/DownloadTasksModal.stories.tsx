import { MockedProvider } from '@apollo/client/testing'
import { Toaster } from '@ecom-web/react-backoffice-ui'
import type { Meta, StoryFn } from '@storybook/react'

import { fetchDownloadTasksMock } from 'src/entities/DownloadTask/api/getDownloadTasks/__mocks__/gqlMocks'

import { DownloadTasksModal } from './DownloadTasksModal'

export default {
  title: 'widgets/DownloadTasksModal',
  component: DownloadTasksModal,
} as Meta<typeof DownloadTasksModal>

const Template: StoryFn<typeof DownloadTasksModal> = (props) => (
  <>
    <MockedProvider mocks={[fetchDownloadTasksMock()]}>
      <DownloadTasksModal {...props} />
    </MockedProvider>

    <Toaster />
  </>
)

export const Default = Template.bind({})
Default.args = {}
