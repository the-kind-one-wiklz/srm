import { EMPTY_SYMBOL, Text } from '@ecom-web/react-backoffice-ui'
import classnames from 'classnames'
import type { FC, ReactNode } from 'react'

import styles from './SubBlockItem.scss'

interface SubBlockItemPropsType {
  children?: ReactNode
  title?: ReactNode
  className?: string
}

export const SubBlockItem: FC<SubBlockItemPropsType> = ({ title, children, className }) => {
  return (
    <div className={classnames(styles.SubBlockItem, className)}>
      {title && (
        <Text color="gray-light" size="a1">
          {title}
        </Text>
      )}
      <Text as="div">{children || EMPTY_SYMBOL}</Text>
    </div>
  )
}
