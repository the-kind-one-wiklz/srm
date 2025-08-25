import { GappedFlex, Select, Text } from '@ecom-web/react-backoffice-ui'
import { type FC, type ReactElement, useCallback, useMemo } from 'react'

import { SrmWarningCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ExpiringIcon } from 'src/shared/ui/warningIcons/ExpiringIcon/ExpiringIcon'
import { ForgottenActivationIcon } from 'src/shared/ui/warningIcons/ForgottenActivationIcon/ForgottenActivationIcon'
import { MissingRegularPriceIcon } from 'src/shared/ui/warningIcons/MissingRegularPriceIcon/MissingRegularPriceIcon'

import styles from './WarningsSelectFilter.scss'

interface WarningsSelectFilterPropsType {
  name: string
  value?: string[]
  onChange(name: string, value: string[]): void
}

type GetLabel = (props: { text: string; icon: ReactElement }) => ReactElement

export const WarningsSelectFilter: FC<WarningsSelectFilterPropsType> = ({ name, value, onChange }) => {
  const { t } = useI18nProvider('entities.PriceList.WarningsSelectFilter')

  const getLabel: GetLabel = ({ text, icon }) => (
    <GappedFlex fluid alignItems="center" className={styles.Option} justifyContent="space-between">
      <Text size="p2">{text}</Text>
      {icon}
    </GappedFlex>
  )

  const options = useMemo(
    () => [
      {
        label: getLabel({ text: t('warningCodes.MISSING_REGULAR_PRICE'), icon: <MissingRegularPriceIcon /> }),
        value: SrmWarningCode.MISSING_REGULAR_PRICE,
      },
      {
        label: getLabel({ text: t('warningCodes.FORGOTTEN_ACTIVATION'), icon: <ForgottenActivationIcon /> }),
        value: SrmWarningCode.FORGOTTEN_ACTIVATION,
      },
      {
        label: getLabel({ text: t('warningCodes.EXPIRING'), icon: <ExpiringIcon /> }),
        value: SrmWarningCode.EXPIRING,
      },
    ],
    [t],
  )

  const handleChange = useCallback(
    (value: string[]) => {
      onChange(name, value)
    },
    [onChange, name],
  )

  return (
    <Select<string>
      multiselectable
      options={options}
      optionsWrapperMinWidth={340}
      placeholder={t('placeholder')}
      value={value}
      onChange={handleChange}
    />
  )
}
