import { type Nullable, Text, useAlertModal } from '@ecom-web/react-backoffice-ui'
import { useCallback } from 'react'

import { SrmPriceListStatus } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

type useEmptyGeoErrorModalType = () => (status: Nullable<SrmPriceListStatus>) => void

export const useEmptyGeoErrorModal: useEmptyGeoErrorModalType = () => {
  const { I18n } = useI18nProvider('entities.PriceList.useEmptyGeoErrorModal')
  const openAlertModal = useAlertModal()

  return useCallback(
    (status) => {
      const textPath = status === SrmPriceListStatus.PLANNED ? 'plannedPriceListText' : 'activePriceListText'

      openAlertModal({
        title: <I18n path="title" />,
        text: (
          <Text>
            <I18n path={textPath} />
          </Text>
        ),
        buttonContent: <I18n path="button" />,
      })
    },
    [I18n, openAlertModal],
  )
}
