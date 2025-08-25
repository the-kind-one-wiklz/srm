import { MockedProvider } from '@apollo/client/testing'
import { Toaster } from '@ecom-web/react-backoffice-ui'
import type { Meta, StoryFn } from '@storybook/react'

import { getCitiesMock } from 'src/shared/api/getCities/__mocks__/gqlMocks'
import { fetchDarkstoresMock } from 'src/shared/api/getDarkstores/__mocks__/gqlMocks'
import { fetchDistributionCentersMock } from 'src/shared/api/getDistributionCenters/__mocks__/gqlMocks'

import { CopyPasteGeoBlock } from './CopyPasteGeoBlock'

export default {
  title: 'features/priceList/CopyPasteGeoBlock',
  component: CopyPasteGeoBlock,
  argTypes: { onPaste: { action: 'onPaste' } },
} as Meta<typeof CopyPasteGeoBlock>

const Template: StoryFn<typeof CopyPasteGeoBlock> = (props) => (
  <MockedProvider mocks={[fetchDarkstoresMock, fetchDistributionCentersMock, getCitiesMock]}>
    <>
      <CopyPasteGeoBlock {...props} />
      <Toaster />
    </>
  </MockedProvider>
)

export const Default = Template.bind({})

Default.args = {
  settingsToCopy: '{ "test": "test" }',
}
