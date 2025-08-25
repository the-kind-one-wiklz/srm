import { useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

type UseTranslationListHandler = (values: string[], options?: { isBold?: boolean }) => string | null

type UseTranslationList = () => UseTranslationListHandler

export const useTranslationList: UseTranslationList = () => {
  const { t } = useI18nProvider('shared.lib.useTranslationList')

  const getQuotedItem = useCallback(
    (isBold?: boolean) => (item: string) => (isBold ? `"<bold>${item}</bold>"` : `"${item}"`),
    [],
  )

  return useCallback<UseTranslationListHandler>(
    (values, options) => {
      const getItem = getQuotedItem(options?.isBold)

      if (values.length === 1) {
        return getItem(values[0] ?? '')
      }

      const firstItems = values.slice(0, -1)
      const lastItem = values.slice(-1)[0] ?? ''

      return `${firstItems.map(getItem).join(', ')} ${t('and')} ${getItem(lastItem)}`
    },
    [t, getQuotedItem],
  )
}
