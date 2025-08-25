import {
  type BackendXlsxValidationErrorType,
  type ImportErrorTypesType,
  type XlsxValidationErrorsType,
  type XlsxValidationRulesType,
  isDefined,
} from '@ecom-web/react-backoffice-ui'

// FIXME: реализация скопирована из pinky-common, после обновления до последней версии нужно добавить экспорт этой фукции в библиотеке
//
// Reference https://gitlab.samokat.io/pinky/common-webapp/-/blob/master/src/components/common/ImportDataFromExcelButton/ImportDataFromExcelButton.utils.ts
export const convertBackendErrorsToValidationErrors = (
  errors: BackendXlsxValidationErrorType,
  rules: XlsxValidationRulesType,
  errorTypes: ImportErrorTypesType,
): XlsxValidationErrorsType =>
  Object.keys(errors)
    .map((type) => {
      const rows = errors[type]

      const errorType = errorTypes[type]

      if (!errorType || !rows?.length) {
        return null
      }

      const rule = rules.find(({ columnKey }) => columnKey === errorType.columnKey)

      return {
        rows: rows.map(({ number, payload }) => ({
          number: parseInt(number),
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
          payload,
        })),
        columnKey: errorType.columnKey,
        columnName: rule?.columnName || '',
        entityName: rule?.entityName || '',
        isCommonError: false,
        ruleType: type,
      }
    })
    .filter(isDefined)
