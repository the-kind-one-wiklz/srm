import type { SelectOptionDefaultType } from '@ecom-web/react-backoffice-ui'
import { useMemo } from 'react'

import { SrmUserRoleCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

type UseRoleOptionsByUserRoleMapHookType = () => Partial<
  Record<SrmUserRoleCode, SelectOptionDefaultType<SrmUserRoleCode>[]>
>

export const useRoleOptionsByUserRoleMap: UseRoleOptionsByUserRoleMapHookType = () => {
  const { t: tUserEntity } = useI18nProvider('entities.User')

  return useMemo(
    () => ({
      [SrmUserRoleCode.SUPERVISOR]: [
        {
          label: tUserEntity(`UserRoleCodeMap.${SrmUserRoleCode.LIMITED_VIEWER}`),
          value: SrmUserRoleCode.LIMITED_VIEWER,
        },
        { label: tUserEntity(`UserRoleCodeMap.${SrmUserRoleCode.VIEWER}`), value: SrmUserRoleCode.VIEWER },
        {
          label: tUserEntity(`UserRoleCodeMap.${SrmUserRoleCode.OPERATIONAL_CONTROLLING}`),
          value: SrmUserRoleCode.OPERATIONAL_CONTROLLING,
        },
        {
          label: tUserEntity(`UserRoleCodeMap.${SrmUserRoleCode.CATEGORY_MANAGER}`),
          value: SrmUserRoleCode.CATEGORY_MANAGER,
        },
        {
          label: tUserEntity(`UserRoleCodeMap.${SrmUserRoleCode.CATEGORY_DIRECTOR}`),
          value: SrmUserRoleCode.CATEGORY_DIRECTOR,
        },
      ],
      [SrmUserRoleCode.CATEGORY_DIRECTOR]: [
        {
          label: tUserEntity(`UserRoleCodeMap.${SrmUserRoleCode.LIMITED_VIEWER}`),
          value: SrmUserRoleCode.LIMITED_VIEWER,
        },
        {
          label: tUserEntity(`UserRoleCodeMap.${SrmUserRoleCode.CATEGORY_MANAGER}`),
          value: SrmUserRoleCode.CATEGORY_MANAGER,
        },
      ],
    }),
    [tUserEntity],
  )
}
