import { MockedProvider } from '@apollo/client/testing'
import { ModalProvider, Toaster } from '@ecom-web/react-backoffice-ui'
import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import { updateManualPriceListsImportPossibilityMock } from '../../api/__mocks__/gqlMocks'

import { PriceListsImportPossibilityToggle } from './PriceListsImportPossibilityToggle'

export default {
  title: 'features/updateManualPriceListsImportPossibility/PriceListsImportPossibilityToggle',
  component: PriceListsImportPossibilityToggle,
  decorators: [
    (Story) => (
      <MockedProvider mocks={[updateManualPriceListsImportPossibilityMock]}>
        <ModalProvider>
          <Story />
          <Toaster />
        </ModalProvider>
      </MockedProvider>
    ),
  ],
  args: {
    supplierId: '1',
    supplierName: 'ООО Агроторг',
  },
  argTypes: {
    isForbidden: {
      control: false,
    },
    onSuccess: {
      control: false,
    },
  },
} as Meta<typeof PriceListsImportPossibilityToggle>

const Template: StoryFn<typeof PriceListsImportPossibilityToggle> = (props) => {
  const [isForbidden, setIsForbidden] = useState(false)

  return <PriceListsImportPossibilityToggle {...props} isForbidden={isForbidden} onSuccess={setIsForbidden} />
}

export const Default = Template.bind({})
