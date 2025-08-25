import { Button, EllipsisText, GappedFlex, ListItem, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as RemoveIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/delete_default.svg'
import type { FC, MouseEventHandler } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_COPY_PASTE_KEY } from '../../config/consts'
import type { OnRemoveHandlerType, OnSelectHandlerType, PasteItem } from '../PasteSettingsButton/PasteSettingsButton'

import styles from './SettingsList.scss'

interface SettingsListPropsType {
  items: PasteItem[]
  onRemove: OnRemoveHandlerType
  onSelect: OnSelectHandlerType
}

export const SettingsList: FC<SettingsListPropsType> = ({ items, onRemove, onSelect }) => {
  const { t } = useI18nProvider(I18N_COPY_PASTE_KEY)

  return (
    <div>
      {items.map((item, index) => {
        const { name, createdAt } = item
        let dateString = ''

        try {
          dateString = t('date', { date: createdAt })
        } catch (e) {
          console.error(e)
        }

        const handleTooltipClick: MouseEventHandler<HTMLDivElement> = (e) => e.stopPropagation()

        return (
          <ListItem
            className={styles.ListItem}
            key={index}
            onClick={() => {
              onSelect(item)
            }}
          >
            <GappedFlex fluid alignItems="center" justifyContent="space-between">
              <EllipsisText size="p2">{name}</EllipsisText>
              <GappedFlex alignItems="center">
                <Text size="p2">{dateString}</Text>
                <Tooltip content={t('remove')} placement="top" onClick={handleTooltipClick}>
                  <Button
                    className={styles.RemoveButton}
                    color="ghost"
                    iconComponent={<RemoveIcon />}
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation()
                      onRemove({ index })
                    }}
                  />
                </Tooltip>
              </GappedFlex>
            </GappedFlex>
          </ListItem>
        )
      })}
    </div>
  )
}
