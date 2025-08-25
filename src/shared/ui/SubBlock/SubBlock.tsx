import { GappedFlex, Text } from '@ecom-web/react-backoffice-ui'
import classnames from 'classnames'
import type { FC, ReactNode } from 'react'

import styles from './SubBlock.scss'

interface SubBlockPropsType {
  children?: ReactNode
  title?: ReactNode
  className?: string
  renderHeader?(): ReactNode
}

export const SubBlock: FC<SubBlockPropsType> = ({ title, className, children, renderHeader }) => {
  return (
    <div className={classnames(styles.SubBlock, className)}>
      <GappedFlex flexDirection="column">
        {renderHeader ? renderHeader() : title && <Text isBold>{title}</Text>}
        {children}
      </GappedFlex>
    </div>
  )
}
