import {
  ConfirmModal,
  FileAttachment,
  Text,
  UploadDropZone,
  type UploaderPropsType,
  useFormField,
  useModal,
} from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'
import { useWatch } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { ACCEPT_FILE, I18N_ROOT_KEY } from '../config/consts'
import { type FormType, ImportPriceListSteps } from '../config/types'

import { Step } from './Step'

const dropzoneErrorsDict: Record<string, 'fileInvalidType' | 'fileTooLarge' | 'fileTooSmall' | undefined> = {
  'file-invalid-type': 'fileInvalidType',
  'file-too-large': 'fileTooLarge',
  'file-too-small': 'fileTooSmall',
  'too-many-files': undefined,
}

type HandleAcceptType = NonNullable<UploaderPropsType['onDropAccepted']>
type HandleRejectType = NonNullable<UploaderPropsType['onDropRejected']>

interface FileStepPropsType {
  resetFileErrors(): void
  onReset(values?: Partial<FormType>): void
}

export const FileStep: FC<FileStepPropsType> = ({ resetFileErrors, onReset }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.FileStep`)
  const { t: tUploader } = useI18nProvider('common.components.Uploader')
  const confirmModal = useModal(ConfirmModal)

  const currentStep = useWatch<FormType, 'currentStep'>({
    name: 'currentStep',
  })
  const {
    field: { value, onChange },
    error,
  } = useFormField<FormType, 'fileProcess'>({
    name: 'fileProcess',
    rules: {
      required: t('required'),
    },
  })

  const formatFile = useCallback((file: File, error?: string) => {
    const id = uuidv4()

    return {
      id,
      file,
      error,
    }
  }, [])

  const handleFile = useCallback(
    (file: File, error?: string) => {
      const formattedFile = formatFile(file, error)

      if (currentStep === ImportPriceListSteps.ATTRIBUTES) {
        confirmModal({
          isVisible: true,
          title: t('confirmOverwrite.title'),
          text: <Text>{t('confirmOverwrite.description')}</Text>,
          cancelButtonContent: t('confirmOverwrite.cancelButton'),
          confirmButtonContent: t('confirmOverwrite.confirmButton'),
          onConfirm: () => {
            onReset({
              currentStep: ImportPriceListSteps.UPLOAD,
              fileProcess: formattedFile,
            })
          },
        })
      } else {
        resetFileErrors()
        onChange(formattedFile)
      }
    },
    [confirmModal, currentStep, formatFile, onChange, onReset, resetFileErrors, t],
  )

  const handleAccept: HandleAcceptType = useCallback(
    (files: File[]) => {
      if (!files[0]) {
        return
      }

      handleFile(files[0])
    },
    [handleFile],
  )

  const handleReject: HandleRejectType = useCallback(
    (fileRejections) => {
      if (!fileRejections[0]) {
        return
      }

      const { file, errors } = fileRejections[0]
      const error = errors
        .reduce<string[]>((errors, error) => {
          const dropzoneError = dropzoneErrorsDict[error.code]

          if (dropzoneError) {
            errors.push(tUploader(`errors.${dropzoneError}`))
          }

          return errors
        }, [])
        .join(', ')

      handleFile(file, error)
    },
    [handleFile, tUploader],
  )

  const handleDelete = useCallback(() => {
    confirmModal({
      isVisible: true,
      title: t('confirmDelete.title'),
      text: <Text>{t('confirmDelete.description')}</Text>,
      cancelButtonContent: t('confirmDelete.cancelButton'),
      confirmButtonColor: 'danger',
      confirmButtonContent: t('confirmDelete.confirmButton'),
      onConfirm: () => onReset(),
    })
  }, [confirmModal, onReset, t])

  return (
    <Step description={t('description')} number={1} title={t('title')}>
      <div>
        <UploadDropZone
          accept={ACCEPT_FILE}
          error={error?.message}
          // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
          label={t(value ? 'fieldLabel' : 'emptyFieldLabel')}
          maxFiles={1}
          multiple={false}
          onAccept={handleAccept}
          onReject={handleReject}
        />
        {/* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition */}
        {value && <FileAttachment withTooltip fileProcess={value} fileSizePrecision={1} onDeleteClick={handleDelete} />}
        {error?.message && (
          <Text color="warning" size="a1">
            {error.message}
          </Text>
        )}
      </div>
    </Step>
  )
}
