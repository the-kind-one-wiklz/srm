import { useCallback } from 'react'

import { useI18nProvider } from '../lib/i18n'

type UseGetDcCityNameType = () => (props: { name: string; isTransit: boolean }) => string

export const useGetDcCityName: UseGetDcCityNameType = () => {
  const { t } = useI18nProvider('shared.lib.useGetDcCityName')

  return useCallback(
    ({ name, isTransit }) => {
      if (isTransit) {
        return t('transitCity', { city: name })
      }

      return t('directCity', { city: name })
    },
    [t],
  )
}
