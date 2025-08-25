import { Flex, Tooltip } from '@ecom-web/react-backoffice-ui'
import { type FC, type MouseEventHandler, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { Counter } from 'src/shared/ui/Counter/Counter'

import { I18N_ROOT_KEY } from '../../config/consts'

import styles from './WarningsCell.scss'

interface WarningsCellPropsType {
  hasWarnings: boolean
}

export const WarningsCell: FC<WarningsCellPropsType> = ({ hasWarnings }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  const stopPropagation = useCallback<MouseEventHandler<HTMLDivElement>>((e) => {
    e.stopPropagation()
  }, [])

  if (!hasWarnings) {
    return null
  }

  return (
    <Tooltip content={t('warningsTooltip')} placement="top" onClick={stopPropagation}>
      <Flex alignItems="center" className={styles.WarningsCell} justifyContent="center">
        <Counter />
      </Flex>
    </Tooltip>
  )
}
