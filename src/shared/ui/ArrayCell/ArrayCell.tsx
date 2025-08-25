import { EllipsisTooltip, Flex, GappedFlex, Text } from '@ecom-web/react-backoffice-ui'
import { type FC, type MouseEventHandler, type ReactNode, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { MoreIcon } from '../MoreIcon/MoreIcon'

import styles from './ArrayCell.scss'

interface ArrayCellPropsType {
  items: ReactNode[]
  isNewVersion?: boolean
  totalCount?: number
  label?: string
  isLabelAlwaysVisible?: boolean
}

export const ArrayCell: FC<ArrayCellPropsType> = ({
  items,
  label: customLabel,
  isNewVersion,
  totalCount,
  isLabelAlwaysVisible,
}) => {
  const { t } = useI18nProvider('shared.ui.ArrayCell')

  const label = customLabel ?? t('label')

  const stopPropagation = useCallback<MouseEventHandler<HTMLDivElement>>((e) => {
    e.stopPropagation()
  }, [])

  if (!items.length) {
    return null
  }

  const renderContent = () => {
    if (isNewVersion) {
      if (items.length === 1) {
        return (
          <div className={styles.Wrapper}>
            <EllipsisTooltip placement="top" onClick={stopPropagation}>
              {isLabelAlwaysVisible && <>{label}: </>}
              {items[0]}
            </EllipsisTooltip>
          </div>
        )
      }

      return (
        <>
          <Text>
            {label}: {totalCount && totalCount === items.length ? t('all') : items.length}
          </Text>

          <MoreIcon displaysCount={false} items={items} />
        </>
      )
    }

    return (
      <>
        <div className={styles.Wrapper}>
          <EllipsisTooltip placement="top" onClick={stopPropagation}>
            {items[0]}
          </EllipsisTooltip>
        </div>

        <Flex>
          <MoreIcon items={items.slice(1)} />
        </Flex>
      </>
    )
  }

  return (
    <GappedFlex alignItems="center" className={styles.ArrayCell} gapSize="small">
      {renderContent()}
    </GappedFlex>
  )
}
