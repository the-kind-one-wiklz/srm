import { Flex, GappedFlex, Loader, ModalContent } from '@ecom-web/react-backoffice-ui'
import type { FC, ReactNode } from 'react'

import styles from './PriceListGeoModalContent.scss'

interface PriceListGeoModalContentPropsType {
  leftContent: ReactNode
  rightContent: ReactNode
  counterBar?: ReactNode
  isLoading?: boolean
}

export const PriceListGeoModalContent: FC<PriceListGeoModalContentPropsType> = ({
  leftContent,
  rightContent,
  counterBar,
  isLoading = false,
}) => {
  return (
    <ModalContent isNoPadding className={styles.Content}>
      <div className={styles.LeftColumn}>{leftContent}</div>
      <div className={styles.Divider} />
      <Flex className={styles.RightColumn} flexDirection="column">
        <div className={styles.RightContent}>{rightContent}</div>
        {counterBar && (
          <GappedFlex alignItems="center" className={styles.CounterBar} gapSize="small">
            {counterBar}
          </GappedFlex>
        )}
      </Flex>

      {isLoading && <Loader />}
    </ModalContent>
  )
}
