import type { BackendXlsxValidationErrorType, Nullable } from '@ecom-web/react-backoffice-ui'

import { SrmErrorCode } from 'src/__generated__/globalTypes'

import type { ImportPriceListApiErrorType } from '../config/types'

export const parseBackendError = (
  error: Nullable<ImportPriceListApiErrorType>,
): Nullable<BackendXlsxValidationErrorType> => {
  if (!error) {
    return
  }

  switch (error.code) {
    case SrmErrorCode.PRODUCT_NOT_FOUND:
      return {
        [SrmErrorCode.PRODUCT_NOT_FOUND]: error.explain.not_exists_products.map((exp) => {
          const [guid, rowNumber] = Object.entries(exp)[0] ?? []
          return { number: rowNumber ?? '', payload: { product_guid: guid ?? '' } }
        }),
      }
    case SrmErrorCode.DUPLICATE_PRODUCT_GUID:
      return {
        [SrmErrorCode.DUPLICATE_PRODUCT_GUID]: error.explain.not_uniq_products.map((exp) => {
          const [guid, rowNumbers] = Object.entries(exp)[0] ?? []
          return { number: rowNumbers?.[0] ?? '0', payload: { value: guid, rows: rowNumbers } }
        }),
      }

    default:
      return
  }
}
