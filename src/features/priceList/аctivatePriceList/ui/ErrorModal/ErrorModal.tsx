import { Button, Modal, ModalContent, ModalFooter, ModalHeader, ModalTitle } from '@ecom-web/react-backoffice-ui'
import type { FC, ReactNode } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'

import styles from './ErrorModal.scss'

export interface ErrorModalPropsType {
  text: ReactNode
  onClose(): void
}

export const ErrorModal: FC<ErrorModalPropsType> = ({ text, onClose }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  return (
    <Modal isVisible className={styles.ErrorModal} onClose={onClose}>
      <ModalHeader>
        <ModalTitle>{t('errorModal.title')}</ModalTitle>
      </ModalHeader>
      <ModalContent>{text}</ModalContent>
      <ModalFooter>
        <Button onClick={onClose}>{t('errorModal.button')}</Button>
      </ModalFooter>
    </Modal>
  )
}
