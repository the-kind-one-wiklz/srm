import { GappedFlex, type PoppingTriggerType, Text, Tooltip, toast } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo, useState } from 'react'

import type { SrmDeliverySchemaCode } from 'src/__generated__/globalTypes'
import type { GeoValueType } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'
import { ToastWithLink } from 'src/shared/ui/ToastWithLink'

import { I18N_COPY_PASTE_KEY } from '../../config/consts'
import { transformCopyPasteData } from '../../model/transformCopyPasteData'
import { useGeoSettings } from '../../model/useGeoSettings'
import {
  CopySettingsButton,
  type CopySettingsButtonOnOpenStatusChangedHandlerType,
  type OnSaveHandlerType,
} from '../CopySettingsButton/CopySettingsButton'
import {
  type OnRemoveHandlerType,
  type OnSelectHandlerType,
  PasteSettingsButton,
  type PasteSettingsButtonOnOpenStatusChangedHandlerType,
} from '../PasteSettingsButton/PasteSettingsButton'

interface CopyPasteGeoBlockPropsType {
  settingsToCopy: string
  contractId: string
  deliverySchemaCode: SrmDeliverySchemaCode
  isCopyDisabled?: boolean
  isPasteDisabled?: boolean
  pasteTooltip?: string
  onPaste?(geoInput: GeoValueType): void
}

export const CopyPasteGeoBlock: FC<CopyPasteGeoBlockPropsType> = ({
  contractId,
  deliverySchemaCode,
  settingsToCopy,
  isCopyDisabled,
  isPasteDisabled,
  pasteTooltip,
  onPaste,
}) => {
  const { distributionCentersMap, isLoading: isDistributionCentersLoading } = useDistributionCentersMap()

  const { t, I18n } = useI18nProvider(I18N_COPY_PASTE_KEY)
  const [copyTrigger, setCopyTrigger] = useState<PoppingTriggerType>('hover')
  const [pasteTrigger, setPasteTrigger] = useState<PoppingTriggerType>('hover')
  const [storageItems, setStorageItems] = useGeoSettings({
    contractId,
    deliverySchemaCode,
  })

  const pasteItems = useMemo(
    () =>
      storageItems.map(({ name, createdAt, params }) => {
        const { geoInput } = transformCopyPasteData.output(params)

        return {
          name,
          createdAt,
          geoInput,
        }
      }),
    [storageItems],
  )

  const handleChangeCopyStatus = useCallback<CopySettingsButtonOnOpenStatusChangedHandlerType>((isOpen) => {
    if (isOpen) {
      setCopyTrigger('alwaysHide')
    }
  }, [])

  const handleChangePasteStatus = useCallback<PasteSettingsButtonOnOpenStatusChangedHandlerType>((isOpen) => {
    if (isOpen) {
      setPasteTrigger('alwaysHide')
    }
  }, [])

  const handleSave = useCallback<OnSaveHandlerType>(
    ({ name }) => {
      setStorageItems([{ name, createdAt: Date.now(), params: settingsToCopy }, ...storageItems])
      toast.success(t('successCopyMessage'))
    },
    [settingsToCopy, setStorageItems, storageItems, t],
  )

  const handleRemove = useCallback<OnRemoveHandlerType>(
    ({ index }) => {
      const name = storageItems[index]?.name ?? ''
      const newStorageItems = storageItems.filter((_, currentIndex) => currentIndex !== index)

      setStorageItems(newStorageItems)
      const successToastId = toast.success(
        <ToastWithLink
          linkText={<I18n path="removeCancel" />}
          mainText={<I18n path="removeSuccess" values={{ name }} />}
          onLinkClick={() => {
            toast.remove(successToastId)
            setStorageItems(storageItems)
          }}
        />,

        { duration: 30000 },
      )
    },
    [storageItems, I18n, setStorageItems],
  )

  const handleSelect = useCallback<OnSelectHandlerType>(
    ({ geoInput, name }) => {
      onPaste?.(geoInput)
      toast.success(t('selectSuccess', { name }))
    },
    [onPaste, t],
  )

  return (
    <GappedFlex gapSize="small">
      <Tooltip content={t('copyTooltip')} placement="top" trigger={copyTrigger}>
        <div>
          <CopySettingsButton
            isDisabled={isDistributionCentersLoading || !distributionCentersMap || isCopyDisabled}
            onOpenStatusChanged={handleChangeCopyStatus}
            onSave={handleSave}
          />
        </div>
      </Tooltip>
      {onPaste && (
        <Tooltip
          content={<Text whiteSpace="pre-line">{pasteTooltip ?? t('pasteTooltip')}</Text>}
          placement="top"
          trigger={pasteTrigger}
        >
          <div>
            <PasteSettingsButton
              disabled={
                isDistributionCentersLoading || !distributionCentersMap || !pasteItems.length || isPasteDisabled
              }
              items={pasteItems}
              onOpenStatusChanged={handleChangePasteStatus}
              onRemove={handleRemove}
              onSelect={handleSelect}
            />
          </div>
        </Tooltip>
      )}
    </GappedFlex>
  )
}
