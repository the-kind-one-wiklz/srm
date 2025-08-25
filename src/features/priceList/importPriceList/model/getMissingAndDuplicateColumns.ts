import {
  type XlsxArrayType,
  type XlsxValidationRulesType,
  getXlsxHeaderNames,
  isDefined,
} from '@ecom-web/react-backoffice-ui'

interface GetMissingAndDuplicateColumnsReturnType {
  missingColumns: string[]
  duplicatedColumns: string[]
}
type GetMissingAndDuplicateColumnsType = (
  data: XlsxArrayType,
  rules: XlsxValidationRulesType,
  columnsHeadersRowNumber: number,
) => GetMissingAndDuplicateColumnsReturnType

export const getMissingAndDuplicateColumns: GetMissingAndDuplicateColumnsType = (
  data,
  rules,
  columnsHeadersRowNumber,
) => {
  const headers = getXlsxHeaderNames(data, rules, columnsHeadersRowNumber).filter(isDefined)

  return rules.reduce<GetMissingAndDuplicateColumnsReturnType>(
    (acc, { columnKey, columnName }) => {
      const headerIndex = headers.findIndex((value) => value === columnKey)
      if (headerIndex === -1) {
        acc.missingColumns.push(columnName)
        return acc
      }
      if (headerIndex !== headers.findLastIndex((value) => value === columnKey)) {
        acc.duplicatedColumns.push(columnName)
      }
      return acc
    },
    { missingColumns: [], duplicatedColumns: [] },
  )
}
