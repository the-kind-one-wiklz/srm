import { Flex, GappedFlex, Text } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as StatusWarningIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/alerts/ico_status_warning.svg'
import type { FC, ReactNode } from 'react'

import styles from './BaseError.scss'

interface BaseErrorPropsType {
  title: string
  subTitle?: string
  description: ReactNode
  caption?: string
}

export const BaseError: FC<BaseErrorPropsType> = ({ title, subTitle, description, caption }) => (
  <GappedFlex gapSize="small">
    <Flex alignItems="center" className={styles.WarningIconWrapper} justifyContent="center">
      <StatusWarningIcon className={styles.WarningIcon} />
    </Flex>

    <div>
      <Text className="margB_8">{title}</Text>
      <GappedFlex alignItems="flex-start" flexDirection="column" gapSize="xsmall">
        {subTitle && <Text size="p2">{subTitle}</Text>}
        {typeof description === 'string' ? <Text size="p2">{description}</Text> : description}
        {caption && (
          <Text color="gray" size="p2">
            {caption}
          </Text>
        )}
      </GappedFlex>
    </div>
  </GappedFlex>
)
