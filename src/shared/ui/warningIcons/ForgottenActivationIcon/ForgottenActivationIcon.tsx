import type { FC } from 'react'

import { ReactComponent as TimeIcon } from 'src/shared/icons/time.svg'

import styles from './ForgottenActivationIcon.scss'

export const ForgottenActivationIcon: FC = () => <TimeIcon className={styles.ErrorIcon} />
