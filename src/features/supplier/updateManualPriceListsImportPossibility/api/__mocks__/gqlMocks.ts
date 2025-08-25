import type { MockedResponse } from '@apollo/client/testing'

import {
  UpdateManualPriceListsImportPossibilityDocument,
  type UpdateManualPriceListsImportPossibilityMutation,
  type UpdateManualPriceListsImportPossibilityMutationVariables,
} from '../__generated__/updateManualPriceListsImportPossibility'

export const updateManualPriceListsImportPossibilityMock: MockedResponse<
  UpdateManualPriceListsImportPossibilityMutation,
  UpdateManualPriceListsImportPossibilityMutationVariables
> = {
  delay: 1_000,
  maxUsageCount: Number.POSITIVE_INFINITY,
  request: {
    query: UpdateManualPriceListsImportPossibilityDocument,
  },
  variableMatcher: () => true,
  result: ({ supplierId, forbid }) => ({
    data: {
      srmUpdateManualPriceListsImportPossibility: {
        id: supplierId,
        isManualPriceListsImportForbidden: forbid,
        __typename: 'SrmSupplier',
      },
    },
  }),
}
