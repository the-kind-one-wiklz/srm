import { EllipsisTooltip, GappedFlex, Text } from '@ecom-web/react-backoffice-ui'
import classNames from 'classnames'
import type { FC, PropsWithChildren } from 'react'

import styles from './TreeItem.scss'

interface TreeItemPropsType {
  subText?: string
  isSecondary?: boolean
}

export const TreeItem: FC<PropsWithChildren<TreeItemPropsType>> = ({ children, subText, isSecondary }) => (
  <GappedFlex alignItems="center" className={classNames(isSecondary && styles.isSecondary)} gapSize="small">
    <div className={styles.Main}>
      <EllipsisTooltip placement="top-start">{children}</EllipsisTooltip>
    </div>
    {subText && (
      <Text color="gray" size="p2">
        <span className="margR_8">•</span>
        {subText}
      </Text>
    )}
  </GappedFlex>
)
