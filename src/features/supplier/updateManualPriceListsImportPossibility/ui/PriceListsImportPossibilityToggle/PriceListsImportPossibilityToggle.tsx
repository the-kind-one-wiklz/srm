import { type TestidPropsType, Toggle, useModal } from '@ecom-web/react-backoffice-ui'
import { type ChangeEventHandler, type FC, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'
import { ConfirmModal } from '../ConfirmModal/ConfirmModal'

export interface PriceListsImportPossibilityTogglePropsType extends TestidPropsType {
  isForbidden: boolean
  supplierId: string
  supplierName: string
  onSuccess?(isForbidden: boolean): void
}

export const PriceListsImportPossibilityToggle: FC<PriceListsImportPossibilityTogglePropsType> = ({
  isForbidden,
  supplierId,
  supplierName,
  testid,
  onSuccess,
}) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const openConfirmModal = useModal(ConfirmModal)

  const handleChange: ChangeEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      const forbid = e.target.checked
      openConfirmModal({ forbid, supplierId, supplierName, testid: testid && `${testid}Modal`, onSuccess })
    },
    [openConfirmModal, supplierId, supplierName, testid, onSuccess],
  )

  return (
    <Toggle reverse checked={isForbidden} testid={testid} onChange={handleChange}>
      {t('label')}
    </Toggle>
  )
}
