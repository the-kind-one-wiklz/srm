import { ConfirmModal, GappedFlex } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'

export type ErrorType = 'prevDate' | 'nextDate'

export interface WarningModalPropsType {
  errorType?: ErrorType
  onCancel(): void
  onConfirm(): void
  onClose(): void
}

export const WarningModal: FC<WarningModalPropsType> = ({ errorType, onCancel, onConfirm, onClose }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  const handleCloseClick = useCallback(() => {
    onCancel()
    onClose()
  }, [onCancel, onClose])

  if (!errorType) {
    return null
  }

  return (
    <ConfirmModal
      isVisible
      cancelButtonContent={t(`warnings.${errorType}.cancelText`)}
      confirmButtonContent={t(`warnings.${errorType}.confirmText`)}
      text={
        <GappedFlex flexDirection="column">
          <div>{t(`warnings.${errorType}.text`)}</div>
          <div>{t(`warnings.${errorType}.question`)}</div>
        </GappedFlex>
      }
      title={t(`warnings.${errorType}.title`)}
      onClose={handleCloseClick}
      onConfirm={onConfirm}
    />
  )
}
