import { EllipsisTooltip } from '@ecom-web/react-backoffice-ui'
import classNames from 'classnames'
import type { FC } from 'react'
import { type LinkProps, Link as RouterLink } from 'react-router-dom'

import styles from './Link.scss'

export const Link: FC<LinkProps> = ({ children, className, ...props }) => (
  <RouterLink className={classNames(styles.Link, className)} target="_blank" {...props}>
    <EllipsisTooltip placement="top">{children}</EllipsisTooltip>
  </RouterLink>
)
