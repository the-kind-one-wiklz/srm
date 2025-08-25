import type { UploaderPropsType } from '@ecom-web/react-backoffice-ui'

import { type FormType, ImportPriceListSteps } from './types'

export const I18N_ROOT_KEY = 'features.priceList.importPriceList'
export const DEFAULT_VALUES: Partial<FormType> = {
  currentStep: ImportPriceListSteps.UPLOAD,
}
export const ACCEPT_FILE: UploaderPropsType['accept'] = {
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
  'application/vnd.ms-excel': ['.xls'],
}
export const INDEX_INCREMENT = 2
export const ROUND_PRICE_PRECISION = 2
