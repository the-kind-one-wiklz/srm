import { Button, Dropdown } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_COPY_PASTE_KEY } from '../../config/consts'
import { CopySettingsForm } from '../CopySettingsForm/CopySettingsForm'

export type OnSaveHandlerType = (params: { name: string }) => void

export type CopySettingsButtonOnOpenStatusChangedHandlerType = (status: boolean) => void

interface CopySettingsButtonPropsType {
  isDisabled?: boolean
  onSave: OnSaveHandlerType
  onOpenStatusChanged?: CopySettingsButtonOnOpenStatusChangedHandlerType
}

export const CopySettingsButton: FC<CopySettingsButtonPropsType> = ({ isDisabled, onSave, onOpenStatusChanged }) => {
  const { I18n } = useI18nProvider(I18N_COPY_PASTE_KEY)

  return (
    <Dropdown
      content={({ setOpenStatus }) => (
        <CopySettingsForm
          onClose={() => {
            setOpenStatus(false)
          }}
          onSubmit={onSave}
        />
      )}
      placement="bottom-start"
      onOpenStatusChanged={onOpenStatusChanged}
    >
      <Button color="ghost" disabled={isDisabled} size="medium">
        <I18n path="copyText" />
      </Button>
    </Dropdown>
  )
}
