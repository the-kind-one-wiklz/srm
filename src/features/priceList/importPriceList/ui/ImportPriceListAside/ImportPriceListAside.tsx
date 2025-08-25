import { isApolloError } from '@apollo/client'
import {
  Aside,
  AsideContent,
  AsideFooter,
  AsideHeader,
  AsideTitle,
  Button,
  Loader,
  Note,
  type Nullable,
  Text,
  type XlsxValidationErrorType,
  useConfirmModal,
} from '@ecom-web/react-backoffice-ui'
import { getGqlGatewayLevelError } from '@ecom-web/react-gql'
import { type FC, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { FormProvider, type SubmitHandler, useForm } from 'react-hook-form'

import type { SrmImportPriceListInput } from 'src/__generated__/globalTypes'
import { APP_ENVS } from 'src/shared/config/envs'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { removeFileExtension } from 'src/shared/lib/removeFileExtension'
import { useDebounceValue } from 'src/shared/lib/useDebounceValue'
import { Link } from 'src/shared/ui/Link/Link'

import { useCreatePriceListMutation } from '../../api/createPriceList/__generated__/createPriceList'
import { DEFAULT_VALUES, I18N_ROOT_KEY } from '../../config/consts'
import {
  type FormType,
  type HandleImportType,
  type ImportPriceListApiErrorType,
  ImportPriceListSteps,
} from '../../config/types'
import { convertBackendErrorsToValidationErrors } from '../../model/convertBackendErrorsToValidationErrors'
import { getDate } from '../../model/getDate'
import { parseBackendError } from '../../model/parseBackendError'
import { roundPriceListPositionPrices } from '../../model/roundPriceListPositionPrices'
import { useErrorTypes } from '../../model/useErrorTypes'
import { useExcelRules } from '../../model/useExcelRules'
import { useFileProcess } from '../../model/useFileProcess'
import { AttributesStep } from '../AttributesStep'
import { FileStep } from '../FileStep'
import { ImportErrors } from '../ImportErrors/ImportErrors'

import styles from './ImportPriceListAside.scss'

interface ImportPriceListAsidePropsType {
  contractEndDate: Nullable<string>
  contractId: string
  onClose(): void
  onImport: HandleImportType
}

export const ImportPriceListAside: FC<ImportPriceListAsidePropsType> = ({
  contractEndDate,
  contractId,
  onClose,
  onImport,
}) => {
  const { t, I18n } = useI18nProvider(`${I18N_ROOT_KEY}.ImportPriceListAside`)
  const [isLoading, setIsLoading] = useState(false)
  const debouncedIsLoading = useDebounceValue(isLoading, 100)
  const [createImportPriceList] = useCreatePriceListMutation()
  const {
    errorType,
    setErrorType,
    duplicatedColumns,
    missingColumns,
    errors,
    setErrors,
    processFile,
    resetErrors: resetFileErrors,
  } = useFileProcess()
  const rules = useExcelRules()
  const errorTypes = useErrorTypes()

  const formMethods = useForm<FormType>({
    defaultValues: DEFAULT_VALUES,
    shouldFocusError: false,
  })
  const {
    formState: { isDirty },
    handleSubmit,
    setValue,
    getValues,
    watch,
    reset: resetForm,
  } = formMethods

  const currentStep = watch('currentStep')

  const confirmExit = useConfirmModal({
    title: t('confirmExit.title'),
    text: <Text>{t('confirmExit.text')}</Text>,
    cancelButtonContent: t('confirmExit.cancelButton'),
    confirmButtonContent: t('confirmExit.confirmButton'),
    onConfirm: onClose,
  })

  const handleCancel = useCallback(() => {
    if (isDirty) {
      confirmExit({})
    } else {
      onClose()
    }
  }, [confirmExit, isDirty, onClose])

  const handleReset = useCallback(
    (values?: Partial<FormType>) => {
      resetForm({ ...DEFAULT_VALUES, ...values }, { keepDefaultValues: true })
      resetFileErrors()
    },
    [resetFileErrors, resetForm],
  )

  const handleFileValidation = useCallback(
    async (ignoreWarnings?: boolean) => {
      const { fileProcess } = getValues()

      return processFile(fileProcess.file, ignoreWarnings)
    },
    [getValues, processFile],
  )

  const handleImport: SubmitHandler<FormType> = useCallback(
    async ({ fileProcess, deliverySchemaCode, startDate, endDate, type, priceListPositions }) => {
      const importParams: SrmImportPriceListInput = {
        name: removeFileExtension(fileProcess.file.name),
        deliverySchemaCode,
        type,
        startDate: String(getDate(startDate)),
        endDate: getDate(endDate),
        priceListPositions,
      }

      try {
        const { data } = await createImportPriceList({
          variables: {
            contractId,
            importParams,
          },
        })

        onImport(data?.srmCreateImportPriceList)
        onClose()
      } catch (e) {
        const parsedBackendError =
          e instanceof Error && isApolloError(e)
            ? parseBackendError(getGqlGatewayLevelError(e)?.extensions as ImportPriceListApiErrorType | undefined)
            : undefined

        setValue('currentStep', ImportPriceListSteps.UPLOAD)

        if (parsedBackendError) {
          setErrorType('errors')
          setErrors(convertBackendErrorsToValidationErrors(parsedBackendError, rules, errorTypes))
        } else {
          setErrorType('common')
        }
      }
    },
    [contractId, createImportPriceList, errorTypes, onClose, onImport, rules, setErrorType, setErrors, setValue],
  )

  const handleWarningConfirm = useCallback(
    async (error: XlsxValidationErrorType) => {
      setIsLoading(true)
      if (error.ruleType === 'PRICE_ROUNDING') {
        const { isValid, priceListPositions } = await handleFileValidation(true)

        if (isValid && priceListPositions?.length) {
          const roundedPositions = roundPriceListPositionPrices(priceListPositions)
          setValue('priceListPositions', roundedPositions)
          setValue('currentStep', ImportPriceListSteps.ATTRIBUTES)
          resetFileErrors()
        }
      }
      setIsLoading(false)
    },
    [handleFileValidation, resetFileErrors, setValue],
  )

  const handleFormSubmit: SubmitHandler<FormType> = useCallback(
    async (values) => {
      if (values.fileProcess.error) {
        return
      }

      setIsLoading(true)
      if (values.currentStep === ImportPriceListSteps.UPLOAD) {
        const { isValid, priceListPositions } = await handleFileValidation(false)

        setValue('priceListPositions', priceListPositions ?? [])
        if (isValid) {
          setValue('currentStep', ImportPriceListSteps.ATTRIBUTES)
        }
      } else {
        await handleImport(values)
      }
      setIsLoading(false)
    },
    [handleFileValidation, handleImport, setValue],
  )

  return (
    <FormProvider {...formMethods}>
      {createPortal(<div className={styles.Shading} onClick={handleCancel} />, document.body)}
      <Aside className={styles.Aside} onClose={handleCancel}>
        <AsideHeader>
          <AsideTitle>{t('title')}</AsideTitle>
        </AsideHeader>

        <AsideContent className="flex_gap_16">
          <Note>
            <I18n
              components={{
                Link: <Link className="bnt_line" to={APP_ENVS.priceListImportTemplateUrl ?? ''} />,
              }}
              path="note"
            />
          </Note>
          <FileStep resetFileErrors={resetFileErrors} onReset={handleReset} />
          {currentStep === ImportPriceListSteps.ATTRIBUTES && <AttributesStep contractEndDate={contractEndDate} />}
          {errorType && (
            <ImportErrors
              duplicatedColumns={duplicatedColumns}
              errors={errors}
              missingColumns={missingColumns}
              type={errorType}
              onWarningConfirm={handleWarningConfirm}
            />
          )}
        </AsideContent>

        <AsideFooter>
          <Button color="secondary" onClick={handleCancel}>
            {t('cancelButton')}
          </Button>
          <Button disabled={Boolean(errorType)} onClick={handleSubmit(handleFormSubmit)}>
            {currentStep === ImportPriceListSteps.UPLOAD ? t('nextStepButton') : t('confirmButton')}
          </Button>
        </AsideFooter>
        {debouncedIsLoading && <Loader size="medium" />}
      </Aside>
    </FormProvider>
  )
}
