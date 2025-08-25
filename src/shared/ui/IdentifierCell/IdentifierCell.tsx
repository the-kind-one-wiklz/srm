import { CopyBlock, type CopyBlockPropsType, EllipsisText, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { type FC, type MouseEventHandler, useCallback, useMemo } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import styles from './IdentifierCell.scss'

interface IdentifierCellPropsType extends Omit<CopyBlockPropsType, 'copyText'> {
  id: string
  maxLength?: number
}

export const IdentifierCell: FC<IdentifierCellPropsType> = ({ id, maxLength, ...props }) => {
  const { t } = useI18nProvider('shared.ui.IdentifierCell')
  const formattedId = useMemo(() => (maxLength ? `...${id.slice(-maxLength)}` : id), [id, maxLength])

  const stopPropagation = useCallback<MouseEventHandler<HTMLDivElement>>((e) => {
    e.stopPropagation()
  }, [])

  return (
    <CopyBlock copyText={id} copyTooltip={t('copyTooltip')} {...props}>
      {maxLength ? (
        <Tooltip content={id} placement="top" onClick={stopPropagation}>
          <Text className={styles.Text}>{formattedId}</Text>
        </Tooltip>
      ) : (
        <EllipsisText className={styles.Text}>{formattedId}</EllipsisText>
      )}
    </CopyBlock>
  )
}
