import { useCallback } from 'react'

import type { SrmDistributorCode } from 'src/__generated__/globalTypes'

import { useI18nProvider } from '../lib/i18n'

type UseGetDistributorNameType = () => (distributor: SrmDistributorCode) => string

export const useGetDistributorName: UseGetDistributorNameType = () => {
  const { t } = useI18nProvider('shared.lib.useGetDistributorName')

  return useCallback((distributor) => t(distributor), [t])
}
