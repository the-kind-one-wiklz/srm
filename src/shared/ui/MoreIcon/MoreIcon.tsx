import { Flex, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as InfoIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/ico_info_square_dark.svg'
import { type FC, type MouseEventHandler, type ReactNode, useCallback } from 'react'

import styles from './MoreIcon.scss'

interface MoreIconPropsType {
  items: ReactNode[]
  displaysCount?: boolean
}

export const MoreIcon: FC<MoreIconPropsType> = ({ items, displaysCount = true }) => {
  const stopPropagation = useCallback<MouseEventHandler<HTMLDivElement>>((e) => {
    e.stopPropagation()
  }, [])

  if (!items.length) {
    return null
  }

  return (
    <Tooltip
      content={
        <Flex flexDirection="column">
          {items.map((text, index) => (
            <Text key={index}>{text}</Text>
          ))}
        </Flex>
      }
      placement="top"
      onClick={stopPropagation}
    >
      {displaysCount ? (
        <Text isDisplayInline as="span" className={styles.MoreIcon} color="gray" size="a1">
          +{items.length}
        </Text>
      ) : (
        <InfoIcon className={styles.InfoIcon} />
      )}
    </Tooltip>
  )
}
