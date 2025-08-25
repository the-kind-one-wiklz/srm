import { Button, type ButtonPropsType } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import {
  type ExportPriceListGeoChangesMutation,
  useExportPriceListGeoChangesMutation,
} from '../api/__generated__/exportPriceListGeoChanges'
import { I18N_ROOT_KEY } from '../config/consts'

export type ExportPriceListGeoChangesSuccessHandlerType = (data: ExportPriceListGeoChangesMutation) => void

interface ExportGeoChangesButtonPropsType extends Omit<ButtonPropsType, 'onClick' | 'onError'> {
  priceListId: string
  onChangeLoading(isLoading: boolean): void
  onSuccess: ExportPriceListGeoChangesSuccessHandlerType
  onError(params?: { onRetry?(): void }): void
}

export const ExportGeoChangesButton: FC<ExportGeoChangesButtonPropsType> = ({
  priceListId,
  onChangeLoading,
  onSuccess,
  onError,
  ...props
}) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const [exportGeoChanges] = useExportPriceListGeoChangesMutation({
    onCompleted: (data) => {
      onSuccess(data)
    },
  })

  const handleClick = useCallback(async () => {
    const exportGeoChangesRequest = async (id: string) => {
      try {
        await exportGeoChanges({
          variables: {
            id,
          },
        })
      } catch {
        onError({
          onRetry: () => exportGeoChangesRequest(id),
        })
      }
    }

    onChangeLoading(true)
    await exportGeoChangesRequest(priceListId)
    onChangeLoading(false)
  }, [exportGeoChanges, onChangeLoading, onError, priceListId])

  return (
    <Button color="ghost" size="medium" onClick={handleClick} {...props}>
      {t('button')}
    </Button>
  )
}
