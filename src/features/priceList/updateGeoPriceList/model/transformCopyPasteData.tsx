import { toast } from '@ecom-web/react-backoffice-ui'

import { I18n } from 'src/shared/lib/i18n'

import type { FormDataType } from '../ui/PriceListGeoModal/PriceListGeoModal'

interface TransformCopyPasteDataType {
  input(formData: FormDataType): string
  output(str: string): FormDataType
}

export const transformCopyPasteData: TransformCopyPasteDataType = {
  input: (formData) => JSON.stringify(formData),
  output: (str) => {
    try {
      const data = (JSON.parse(str) || {}) as Partial<FormDataType>

      return {
        geoInput: {
          cities: data.geoInput?.cities ?? [],
          darkstores: data.geoInput?.darkstores ?? [],
          distributionCenters: data.geoInput?.distributionCenters ?? [],
        },
      }
    } catch {
      toast.error(<I18n path="features.priceList.updateGeoPriceList.copyPasteError" />)

      return { geoInput: { cities: [], darkstores: [], distributionCenters: [] } }
    }
  },
}
