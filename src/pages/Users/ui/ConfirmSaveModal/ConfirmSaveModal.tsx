import { Button, Modal, ModalContent, ModalFooter, ModalHeader, ModalTitle } from '@ecom-web/react-backoffice-ui'
import type { FC, ReactNode } from 'react'

import styles from './ConfirmSaveModal.scss'

interface ConfirmSaveModalPropsType {
  title: ReactNode
  text: ReactNode
  cancelText: string
  confirmText: string
  onCancel(): void
  onConfirm(): void
  onClose(): void
}

export const ConfirmSaveModal: FC<ConfirmSaveModalPropsType> = ({
  title,
  text,
  confirmText,
  cancelText,
  onCancel,
  onConfirm,
  onClose,
}) => {
  const handleCancel = () => {
    onCancel()
    onClose()
  }

  const handleConfirm = () => {
    onConfirm()
    onClose()
  }
  return (
    <Modal isVisible className={styles.ConfirmSaveModal} onClose={handleCancel}>
      <ModalHeader>
        <ModalTitle>{title}</ModalTitle>
      </ModalHeader>
      <ModalContent>{text}</ModalContent>
      <ModalFooter>
        <Button color="secondary" onClick={handleCancel}>
          {cancelText}
        </Button>
        <Button onClick={handleConfirm}>{confirmText}</Button>
      </ModalFooter>
    </Modal>
  )
}
