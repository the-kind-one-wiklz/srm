import {
  Button,
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  type TestidPropsType,
  Text,
  toast,
} from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { useUpdateManualPriceListsImportPossibilityMutation } from '../../api/__generated__/updateManualPriceListsImportPossibility'
import { I18N_ROOT_KEY } from '../../config/consts'

import styles from './ConfirmModal.scss'

interface ConfirmModalPropsType extends TestidPropsType {
  forbid: boolean
  supplierId: string
  supplierName: string
  onClose(): void
  onSuccess?(isForbidden: boolean): void
}

export const ConfirmModal: FC<ConfirmModalPropsType> = ({
  forbid,
  supplierId,
  supplierName,
  testid,
  onClose,
  onSuccess,
}) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.ConfirmModal`)
  const [updateImportPossibility, { loading }] = useUpdateManualPriceListsImportPossibilityMutation({
    onCompleted(data) {
      const { isManualPriceListsImportForbidden } = data.srmUpdateManualPriceListsImportPossibility

      toast.success(
        isManualPriceListsImportForbidden
          ? t('forbidSuccessMessage', { supplierName })
          : t('permitSuccessMessage', { supplierName }),
      )
      onClose()
      onSuccess?.(isManualPriceListsImportForbidden)
    },
    onError() {
      toast.error(forbid ? t('forbidErrorMessage') : t('permitErrorMessage'))
    },
  })

  const handleConfirm = useCallback(() => {
    void updateImportPossibility({ variables: { forbid, supplierId } })
  }, [forbid, supplierId, updateImportPossibility])

  return (
    <Modal isVisible className={styles.ConfirmModal} testid={testid} onClose={onClose}>
      <ModalHeader>
        <ModalTitle>{forbid ? t('forbidTitle') : t('permitTitle')}</ModalTitle>
      </ModalHeader>
      <ModalContent>
        <Text>{forbid ? t('forbidDescription') : t('permitDescription')}</Text>
      </ModalContent>
      <ModalFooter>
        <Button color="secondary" testid={testid && `${testid}CancelButton`} onClick={onClose}>
          {t('cancelButton')}
        </Button>
        <Button loading={loading} testid={testid && `${testid}ConfirmButton`} onClick={handleConfirm}>
          {forbid ? t('forbidConfirmButton') : t('permitConfirmButton')}
        </Button>
      </ModalFooter>
    </Modal>
  )
}
