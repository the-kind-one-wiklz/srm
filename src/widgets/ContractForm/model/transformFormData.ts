import type { SrmUpdateContractInput } from 'src/__generated__/globalTypes'
import type { GetContractQuery, UpdateContractMutationVariables } from 'src/entities/Contract'

interface TransformFormDataType {
  input: (
    contactPerson?: GetContractQuery['srmContractContact'],
    priceUpdateFrequency?: string | null,
  ) => SrmUpdateContractInput
  output: (props: { formData: SrmUpdateContractInput; contractId: string }) => UpdateContractMutationVariables
}

export const transformFormData: TransformFormDataType = {
  input: (contactPerson, priceUpdateFrequency) => ({
    contactPersonId: contactPerson?.id,
    priceUpdateFrequency,
  }),
  output: ({ formData, contractId }) => ({
    contractId,
    contractParams: {
      contactPersonId: formData.contactPersonId,
      priceUpdateFrequency: formData.priceUpdateFrequency,
    },
  }),
}
