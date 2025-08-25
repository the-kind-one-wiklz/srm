import { useMemo } from 'react'

import { SrmPriceListStatus } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

type UsePriceListStatusOptionsType = () => { value: SrmPriceListStatus; label: string }[]

export const usePriceListStatusOptions: UsePriceListStatusOptionsType = () => {
  const { t } = useI18nProvider('entities.PriceList.PriceListStatusMap')

  return useMemo<{ value: SrmPriceListStatus; label: string }[]>(
    () =>
      [
        SrmPriceListStatus.ACTIVE,
        SrmPriceListStatus.CANCELED,
        SrmPriceListStatus.EXPIRED,
        SrmPriceListStatus.INACTIVE,
        SrmPriceListStatus.PLANNED,
        SrmPriceListStatus.AWAITING_APPROVAL,
      ].map((status) => ({ value: status, label: t(status) })),
    [t],
  )
}
