import type { XlsxValidationErrorType, XlsxValidationErrorsType } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'
import type { ImportErrorType } from '../../config/types'
import { useErrorTypes } from '../../model/useErrorTypes'
import { BaseError } from '../BaseError/BaseError'
import { ValidationError } from '../ValidationError'

interface ImportErrorsPropsType {
  type: ImportErrorType
  errors: XlsxValidationErrorsType
  missingColumns?: string[]
  duplicatedColumns?: string[]
  onWarningConfirm(error: XlsxValidationErrorType): void
}

export const ImportErrors: FC<ImportErrorsPropsType> = ({
  type,
  errors,
  missingColumns = [],
  duplicatedColumns = [],
  onWarningConfirm,
}) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.ImportErrors`)
  const errorTypes = useErrorTypes()

  const formatColumns = useCallback((columns: string[]) => columns.map((column) => `«${column}»`).join(', '), [])

  switch (type) {
    case 'missing-columns':
      return (
        <BaseError
          caption={t('errorCaption')}
          description={t(
            missingColumns.length === 1 ? 'MissingColumns.description' : 'MissingColumns.descriptionMultiple',
            { columns: formatColumns(missingColumns) },
          )}
          title={t('MissingColumns.title')}
        />
      )
    case 'duplicated-columns':
      return (
        <BaseError
          caption={t('errorCaption')}
          description={t('DuplicatedColumns.description', {
            columns: formatColumns(duplicatedColumns),
          })}
          title={t('DuplicatedColumns.title')}
        />
      )
    case 'void':
      return <BaseError description={t('VoidError.description')} title={t('VoidError.title')} />
    case 'common':
      return <BaseError description={t('CommonError.description')} title={t('CommonError.title')} />
    case 'errors':
      return <ValidationError errorTypes={errorTypes} errors={errors} onWarningConfirm={onWarningConfirm} />
    default:
      return null
  }
}
