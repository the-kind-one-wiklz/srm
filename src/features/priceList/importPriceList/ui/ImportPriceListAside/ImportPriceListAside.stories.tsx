import { MockedProvider } from '@apollo/client/testing'
import { ModalProvider } from '@ecom-web/react-backoffice-ui'
import type { Meta, StoryFn } from '@storybook/react'
import { MemoryRouter } from 'react-router-dom'

import {
  CONTRACT_ID_MOCK,
  createPriceListMock,
  getValidationPriceListProductsMock,
} from '../../api/createPriceList/__mocks__/gqlMocks'

import { ImportPriceListAside } from './ImportPriceListAside'

export default {
  title: 'features/importPriceList/ImportPriceListAside',
  component: ImportPriceListAside,
  parameters: { actions: { argTypesRegex: '^on.*' } },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <ModalProvider>
          <MockedProvider mocks={[getValidationPriceListProductsMock, createPriceListMock]}>
            <Story />
          </MockedProvider>
        </ModalProvider>
      </MemoryRouter>
    ),
  ],
} as Meta<typeof ImportPriceListAside>

const Template: StoryFn<typeof ImportPriceListAside> = (props) => <ImportPriceListAside {...props} />

export const Default = Template.bind({})
Default.args = {
  contractEndDate: null,
  contractId: CONTRACT_ID_MOCK,
}
