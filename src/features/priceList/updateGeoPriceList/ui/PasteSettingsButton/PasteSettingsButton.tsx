import { Button, Dropdown } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { GeoValueType } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_COPY_PASTE_KEY } from '../../config/consts'
import { SettingsList } from '../SettingsList/SettingsList'

export interface PasteItem {
  name: string
  createdAt: number
  geoInput: GeoValueType
}

export type OnSelectHandlerType = (item: PasteItem) => void
export type OnRemoveHandlerType = (props: { index: number }) => void

export type PasteSettingsButtonOnOpenStatusChangedHandlerType = (isOpen: boolean) => void

interface PasteSettingsButtonPropsType {
  items: PasteItem[]
  onSelect: OnSelectHandlerType
  onRemove: OnRemoveHandlerType
  disabled?: boolean
  onOpenStatusChanged?: PasteSettingsButtonOnOpenStatusChangedHandlerType
}

export const PasteSettingsButton: FC<PasteSettingsButtonPropsType> = ({
  items,
  onSelect,
  onRemove,
  disabled,
  onOpenStatusChanged,
}) => {
  const { I18n } = useI18nProvider(I18N_COPY_PASTE_KEY)

  const PasteButton = (
    <Button color="ghost" disabled={disabled} size="medium">
      <I18n path="pasteText" />
    </Button>
  )

  if (disabled) {
    return PasteButton
  }

  return (
    <Dropdown
      content={({ setOpenStatus }) => (
        <SettingsList
          items={items}
          onRemove={onRemove}
          onSelect={(item) => {
            setOpenStatus(false)
            onSelect(item)
          }}
        />
      )}
      onOpenStatusChanged={onOpenStatusChanged}
    >
      {PasteButton}
    </Dropdown>
  )
}
