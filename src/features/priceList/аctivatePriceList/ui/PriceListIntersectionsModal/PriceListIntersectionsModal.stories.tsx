import { MockedProvider } from '@apollo/client/testing'
import type { Meta, StoryFn } from '@storybook/react'
import { MemoryRouter, generatePath } from 'react-router-dom'

import { fetchPriceListIntersectionsMock } from '../../api/getPriceListIntersections/__mocks__/gqlMocks'

import { PriceListIntersectionsModal } from './PriceListIntersectionsModal'

const PRICE_LIST_ID = 'd5c85234-7562-4981-b393-4e45cdb257a5'

export default {
  title: 'features/activatePriceList/PriceListIntersectionsModal',
  component: PriceListIntersectionsModal,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <MockedProvider mocks={fetchPriceListIntersectionsMock(PRICE_LIST_ID)}>
          <Story />
        </MockedProvider>
      </MemoryRouter>
    ),
  ],
} as Meta<typeof PriceListIntersectionsModal>

const Template: StoryFn<typeof PriceListIntersectionsModal> = (props) => <PriceListIntersectionsModal {...props} />

export const Default = Template.bind({})
Default.args = {
  contractId: '123456789',
  id: PRICE_LIST_ID,
  name: 'Напитки, соки, воды, безалкогольные напитки с очень длинным названием просто огромнейшим',
  generatePriceListLink({ contractId, id }) {
    return {
      pathname: generatePath('/:contractId/:id', { contractId, id }),
    }
  },
}
