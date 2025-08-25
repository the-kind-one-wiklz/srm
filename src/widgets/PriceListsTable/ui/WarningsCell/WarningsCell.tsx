import { Flex, GappedFlex, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { type FC, type MouseEventHandler, useCallback, useMemo } from 'react'

import { SrmWarningCode } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ExpiringIcon } from 'src/shared/ui/warningIcons/ExpiringIcon/ExpiringIcon'
import { ForgottenActivationIcon } from 'src/shared/ui/warningIcons/ForgottenActivationIcon/ForgottenActivationIcon'
import { MissingRegularPriceIcon } from 'src/shared/ui/warningIcons/MissingRegularPriceIcon/MissingRegularPriceIcon'

import { I18N_ROOT_KEY } from '../../config/consts'

import styles from './WarningsCell.scss'

const warningsIconsMap: Record<SrmWarningCode, FC> = {
  [SrmWarningCode.EXPIRING]: ExpiringIcon,
  [SrmWarningCode.FORGOTTEN_ACTIVATION]: ForgottenActivationIcon,
  [SrmWarningCode.MISSING_REGULAR_PRICE]: MissingRegularPriceIcon,
}

interface WarningsCellPropsType {
  warnings?: PriceListFragment['warnings']
}

export const WarningsCell: FC<WarningsCellPropsType> = ({ warnings }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  const stopPropagation = useCallback<MouseEventHandler<HTMLDivElement>>((e) => {
    e.stopPropagation()
  }, [])

  const warningsIcons = useMemo(
    () =>
      warnings?.map(({ code }) => {
        const Icon = warningsIconsMap[code]

        return (
          <Tooltip
            className={styles.Tooltip}
            content={<Text whiteSpace="pre-line">{t(`warnings.${code}`)}</Text>}
            key={code}
            placement="top"
            onClick={stopPropagation}
          >
            <Flex>
              <Icon />
            </Flex>
          </Tooltip>
        )
      }),
    [stopPropagation, t, warnings],
  )

  return (
    <GappedFlex fluid alignItems="center" className={styles.WarningsCell} gapSize="small" justifyContent="center">
      {warningsIcons}
    </GappedFlex>
  )
}
