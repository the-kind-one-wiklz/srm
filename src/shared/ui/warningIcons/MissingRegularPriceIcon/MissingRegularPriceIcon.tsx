import type { FC } from 'react'

import { ReactComponent as WarningIcon } from 'src/shared/icons/warning.svg'

import styles from './MissingRegularPriceIcon.scss'

export const MissingRegularPriceIcon: FC = () => <WarningIcon className={styles.WarningIcon} />
