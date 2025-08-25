import {
  Button,
  GappedFlex,
  type ImportErrorTypesType,
  LinkButton,
  Text,
  type XlsxValidationErrorType,
  type XlsxValidationErrorsType,
} from '@ecom-web/react-backoffice-ui'
import _groupBy from 'lodash/groupBy'
import { type FC, type ReactNode, useState } from 'react'

import { i18nInstance, useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'

import { BaseError } from './BaseError/BaseError'

const DISPLAY_COUNT = 13
const DISPLAY_PAYLOAD_COUNT = 5
const I18N_KEY = `${I18N_ROOT_KEY}.ImportErrors.ValidationError`

type RowType = XlsxValidationErrorType['rows'][number]

interface ImportErrorsPropsType {
  errors: XlsxValidationErrorsType
  errorTypes: ImportErrorTypesType
  onWarningConfirm(error: XlsxValidationErrorType): void
}

export const ValidationError: FC<ImportErrorsPropsType> = ({ errors, errorTypes, onWarningConfirm }) => {
  const { t } = useI18nProvider(I18N_KEY)
  const { t: tImportErrors } = useI18nProvider(`${I18N_ROOT_KEY}.ImportErrors`)
  const [expandedErrors, setExpandedErrors] = useState<string[]>([])

  const getTypedI18nKey = (i18nKey: string): Parameters<typeof t>['0'] => i18nKey as Parameters<typeof t>['0']

  const groupedErrors = _groupBy(errors, (error) => `${error.columnKey}-${error.ruleType === 'required' ? 1 : 0}`)
  const hasWarnings = errors.some(({ ruleType }) => ruleType === 'PRICE_ROUNDING')
  const hasMultipleErrors = errors.length > 1 || (errors[0] && errors[0].rows.length > 1)

  const toggleError = (error: string) =>
    setExpandedErrors((expandedErrors) =>
      expandedErrors.includes(error)
        ? expandedErrors.filter((expandedError) => expandedError !== error)
        : [...expandedErrors, error],
    )

  const renderErrorTitle = (error: XlsxValidationErrorType, type: 'title' | 'subTitle'): string => {
    const i18nKey = getTypedI18nKey(`types.${error.ruleType}.${type}`)

    if (!i18nInstance.exists(`${I18N_KEY}.${i18nKey}`)) {
      return ''
    }

    return t(i18nKey, {
      name: `«${error.entityName}»`,
      count: error.rows.length,
    })
  }

  const renderRow = (error: XlsxValidationErrorType, row: RowType): ReactNode => {
    const errorType = errorTypes[error.ruleType]

    if (errorType?.renderRow) {
      return errorType.renderRow(row)
    }

    return row.number
  }

  const renderCommonErrorText = (error: XlsxValidationErrorType) => {
    const rowsCount = error.rows.length
    const shouldTruncateRows =
      (error.columnKey !== 'price' || error.ruleType === 'required') && rowsCount > DISPLAY_COUNT
    const postfixPath = getTypedI18nKey(
      rowsCount > 1 ? `types.${error.ruleType}.rowMultiple` : `types.${error.ruleType}.row`,
    )
    const rows = shouldTruncateRows ? error.rows.slice(0, DISPLAY_COUNT) : error.rows
    const formattedRows = rows.map((row) => row.number).join(', ')

    return (
      <Text size="p2">
        {t(postfixPath, {
          name: error.entityName,
          rows: formattedRows,
        })}
        {shouldTruncateRows && t('andMore', { count: rowsCount - DISPLAY_COUNT })}
      </Text>
    )
  }

  const renderError = (error: XlsxValidationErrorType, subTitle?: string): ReactNode => {
    const isExpanded = expandedErrors.includes(error.ruleType)
    const totalCount = error.rows.length
    const displayedRows =
      isExpanded || error.ruleType !== 'PRICE_ROUNDING' ? error.rows : error.rows.slice(0, DISPLAY_PAYLOAD_COUNT)

    return (
      <div key={error.ruleType}>
        {subTitle && <Text size="p2">{subTitle}</Text>}
        {error.isCommonError || !errorTypes[error.ruleType]?.renderRow ? (
          renderCommonErrorText(error)
        ) : (
          <div>
            {displayedRows.map((row, index) => (
              <Text key={index} size="p2">
                {renderRow(error, row)}
              </Text>
            ))}

            {error.ruleType === 'PRICE_ROUNDING' && totalCount > DISPLAY_PAYLOAD_COUNT && (
              <LinkButton className="margT_8" onClick={() => toggleError(error.ruleType)}>
                {isExpanded ? t('expandButton.hide') : t('expandButton.show', { count: totalCount })}
              </LinkButton>
            )}
          </div>
        )}
      </div>
    )
  }

  const renderGroupErrors = (errors: XlsxValidationErrorType[]) => {
    if (!errors[0]) {
      return
    }

    if (errors.length === 1) {
      const error = errors[0]
      const title = renderErrorTitle(error, 'title')
      const subTitle = renderErrorTitle(error, 'subTitle')

      return (
        <BaseError
          description={
            <div>
              {renderError(error)}
              {error.ruleType === 'PRICE_ROUNDING' && (
                <Button className="margT_24" size="small" onClick={() => onWarningConfirm(error)}>
                  {t('types.PRICE_ROUNDING.confirmButton')}
                </Button>
              )}
            </div>
          }
          subTitle={subTitle}
          title={title}
        />
      )
    }

    const title = renderErrorTitle(errors[0], 'title')
    const description = (
      <GappedFlex flexDirection="column">
        {errors.map((error, index) => renderError(error, `${index + 1}. ${renderErrorTitle(error, 'subTitle')}`))}
      </GappedFlex>
    )

    return <BaseError description={description} title={title} />
  }

  return (
    <div>
      <GappedFlex alignItems="flex-start" className="margB_4" flexDirection="column">
        {Object.values(groupedErrors).map(renderGroupErrors)}
      </GappedFlex>
      {!hasWarnings && (
        <Text className="margL_24" color="gray" size="p2">
          {tImportErrors(hasMultipleErrors ? 'multipleErrorsCaption' : 'errorCaption')}
        </Text>
      )}
    </div>
  )
}
