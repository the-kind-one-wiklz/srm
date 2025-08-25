import type {
  BackendXlsxValidationErrorType,
  ImportErrorTypesType,
  NonEmptyArray,
  RowType,
  XlsxValidationErrorsType,
  XlsxValidationRulesType,
} from '@ecom-web/react-backoffice-ui'

import { INDEX_INCREMENT, ROUND_PRICE_PRECISION } from '../config/consts'
import type { ColumnKeysType, ValidationErrorsType } from '../config/types'

import { convertBackendErrorsToValidationErrors } from './convertBackendErrorsToValidationErrors'

type ValidateRowsErrorsType = Partial<BackendXlsxValidationErrorType<ValidationErrorsType>>
type ValidateRowsType = (params: {
  rows: RowType<ColumnKeysType>[]
  ignoreWarnings?: boolean
  rules: XlsxValidationRulesType
  errorTypes: ImportErrorTypesType
}) => XlsxValidationErrorsType

export const validateRows: ValidateRowsType = ({ rows, ignoreWarnings, rules, errorTypes }) => {
  const uniqueMap: Record<string, NonEmptyArray<number>> = {}

  rows.forEach((row, index) => {
    const guid = row.product_guid.toLowerCase()

    if (uniqueMap[guid]) {
      uniqueMap[guid].push(index + INDEX_INCREMENT)
    } else {
      uniqueMap[guid] = [index + INDEX_INCREMENT]
    }
  })

  const errors: ValidateRowsErrorsType = {}

  Object.entries(uniqueMap).forEach(([guid, indexes]) => {
    if (indexes.length < 2) {
      return
    }

    if (!errors.DUPLICATE_PRODUCT_GUID) {
      errors.DUPLICATE_PRODUCT_GUID = []
    }

    errors.DUPLICATE_PRODUCT_GUID.push({
      number: indexes[0].toString(),
      payload: {
        value: guid,
        rows: indexes,
      },
    })
  })

  if (errors.DUPLICATE_PRODUCT_GUID?.length || ignoreWarnings) {
    return convertBackendErrorsToValidationErrors(errors, rules, errorTypes)
  }

  rows.forEach((row, index) => {
    const price = row.price
    const precision = price.includes('.') ? (price.split('.')[1]?.length ?? 0) : 0

    if (precision <= ROUND_PRICE_PRECISION) {
      return
    }

    if (!errors.PRICE_ROUNDING) {
      errors.PRICE_ROUNDING = []
    }

    errors.PRICE_ROUNDING.push({
      number: (index + INDEX_INCREMENT).toString(),
      payload: {
        value: price,
      },
    })
  })

  return convertBackendErrorsToValidationErrors(errors, rules, errorTypes)
}
