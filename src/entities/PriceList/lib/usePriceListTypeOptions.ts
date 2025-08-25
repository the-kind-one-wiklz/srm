import { useMemo } from 'react'

import { SrmPriceListType } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

type UsePriceListTypeOptionsType = (params?: { withPromo?: boolean }) => { value: SrmPriceListType; label: string }[]

export const usePriceListTypeOptions: UsePriceListTypeOptionsType = (params) => {
  const { t } = useI18nProvider('entities.PriceList.PriceListTypeMap')

  const { withPromo = false } = params ?? {}

  return useMemo<{ value: SrmPriceListType; label: string }[]>(
    () => [
      { value: SrmPriceListType.REGULAR, label: t('regular') },
      { value: SrmPriceListType.PROMO, label: t('promo') },
      ...(withPromo ? [{ value: SrmPriceListType.PROMO_IMPORT, label: t('promo_import') }] : []),
    ],
    [t, withPromo],
  )
}
