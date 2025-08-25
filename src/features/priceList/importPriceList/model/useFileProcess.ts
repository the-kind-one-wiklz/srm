import {
  type BackendXlsxValidationErrorType,
  type XlsxValidationErrorsType,
  convertXlsxArrayToObjectArray,
  convertXlsxFileToArray,
  validateXlsxArrayData,
} from '@ecom-web/react-backoffice-ui'
import { type Dispatch, type SetStateAction, useCallback, useMemo, useState } from 'react'

import type { SrmValidatePriceListProductsInput } from 'src/__generated__/globalTypes'

import { useValidationPriceListProductsLazyQuery } from '../api/validationPriceListProducts/__generated__/validationPriceListProducts'
import { INDEX_INCREMENT } from '../config/consts'
import type { FormType, ImportErrorType, ValidationErrorsType } from '../config/types'

import { convertBackendErrorsToValidationErrors } from './convertBackendErrorsToValidationErrors'
import { getMissingAndDuplicateColumns } from './getMissingAndDuplicateColumns'
import { useErrorTypes } from './useErrorTypes'
import { useExcelRules } from './useExcelRules'
import { validateRows } from './validateRows'

const COLUMNS_HEADERS_ROW_NUMBER = 0

type ProcessFileType = (
  file: File,
  ignoreWarnings?: boolean,
) => Promise<{ isValid: boolean; priceListPositions?: FormType['priceListPositions'] }>

type UseFileProcessType = () => {
  errors: XlsxValidationErrorsType
  setErrors: Dispatch<SetStateAction<XlsxValidationErrorsType>>
  errorType?: ImportErrorType
  setErrorType: Dispatch<SetStateAction<ImportErrorType | undefined>>
  missingColumns?: string[]
  duplicatedColumns?: string[]
  resetErrors(): void
  processFile: ProcessFileType
}

export const useFileProcess: UseFileProcessType = () => {
  const [errorType, setErrorType] = useState<ImportErrorType>()
  const [missingColumns, setMissingColumns] = useState<string[]>([])
  const [duplicatedColumns, setDuplicatedColumns] = useState<string[]>([])
  const [errors, setErrors] = useState<XlsxValidationErrorsType>([])
  const rules = useExcelRules()
  const errorTypes = useErrorTypes()
  const [getValidationPriceListProducts] = useValidationPriceListProductsLazyQuery({
    fetchPolicy: 'no-cache',
  })

  const performBackendValidation = useCallback(
    async (
      products: SrmValidatePriceListProductsInput[],
    ): Promise<{ isValid: boolean; errors?: Partial<BackendXlsxValidationErrorType<ValidationErrorsType>> }> => {
      const { data, error } = await getValidationPriceListProducts({
        variables: {
          products,
        },
      })

      if (error) {
        return {
          isValid: false,
        }
      }

      const invalidPositions = data?.srmValidatePriceListProducts.filter(({ isValid }) => !isValid)

      if (invalidPositions?.length) {
        const errors: Partial<BackendXlsxValidationErrorType<ValidationErrorsType>> = {
          PRODUCT_NOT_FOUND: invalidPositions.map(({ rowNumber, productGuid }) => ({
            number: rowNumber,
            payload: { product_guid: productGuid },
          })),
        }

        return {
          isValid: false,
          errors,
        }
      }

      return {
        isValid: true,
      }
    },
    [getValidationPriceListProducts],
  )

  const processFile: ProcessFileType = useCallback(
    async (file: File, ignoreWarnings?: boolean) => {
      try {
        const xlsxArray = await convertXlsxFileToArray(file)

        if (!xlsxArray.length) {
          setErrorType('void')
          return {
            isValid: false,
          }
        }

        const { missingColumns, duplicatedColumns } = getMissingAndDuplicateColumns(
          xlsxArray,
          rules,
          COLUMNS_HEADERS_ROW_NUMBER,
        )

        if (missingColumns.length > 0) {
          setErrorType('missing-columns')
          setMissingColumns(missingColumns)
          return {
            isValid: false,
          }
        }

        if (duplicatedColumns.length > 0) {
          setErrorType('duplicated-columns')
          setDuplicatedColumns(duplicatedColumns)
          return {
            isValid: false,
          }
        }

        const validationErrors = validateXlsxArrayData(xlsxArray, rules, COLUMNS_HEADERS_ROW_NUMBER)

        if (validationErrors.length > 0) {
          setErrors(validationErrors)
          setErrorType('errors')
          return {
            isValid: false,
          }
        }

        const rows = convertXlsxArrayToObjectArray(xlsxArray, rules, COLUMNS_HEADERS_ROW_NUMBER)

        if (rows.length === 0) {
          setErrorType('void')
          return {
            isValid: false,
          }
        }

        const customValidationErrors = validateRows({ rows, ignoreWarnings, rules, errorTypes })
        const priceListPositions = rows.map((value, index) => ({
          rowNumber: String(index + INDEX_INCREMENT),
          productGuid: value.product_guid,
          price: parseFloat(value.price),
        }))

        if (customValidationErrors.length) {
          setErrors(customValidationErrors)
          setErrorType('errors')
          return {
            isValid: false,
            priceListPositions,
          }
        }

        const products = priceListPositions.map(({ price: _, ...position }) => position)
        const { isValid, errors: backendErrors } = await performBackendValidation(products)

        if (!isValid) {
          setErrors(backendErrors ? convertBackendErrorsToValidationErrors(backendErrors, rules, errorTypes) : [])
          setErrorType(backendErrors ? 'errors' : 'common')
          return {
            isValid: false,
          }
        }

        return {
          isValid: true,
          priceListPositions,
        }
      } catch {
        setErrorType('common')
        return { isValid: false }
      }
    },
    [errorTypes, performBackendValidation, rules],
  )

  const resetErrors = useCallback(() => {
    setErrorType(undefined)
    setErrors([])
    setMissingColumns([])
    setDuplicatedColumns([])
  }, [])

  return useMemo(
    () => ({ errorType, setErrorType, errors, setErrors, missingColumns, duplicatedColumns, processFile, resetErrors }),
    [errorType, errors, missingColumns, duplicatedColumns, processFile, resetErrors],
  )
}
