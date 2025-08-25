import { Button, type ButtonPropsType } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as DownloadIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/download_default.svg'
import { type FC, useCallback } from 'react'

import type { SelectablePaginationDataTableSelectionType } from '../config/tableTypes'
import { useI18nProvider } from '../lib/i18n'

interface MultipleExportButtonPropsType extends Omit<ButtonPropsType, 'onClick'> {
  totalCount: number
  selected: SelectablePaginationDataTableSelectionType<{ id: string }>
  onClick(ids?: string[]): void
}

export const MultipleExportButton: FC<MultipleExportButtonPropsType> = ({
  selected,
  totalCount,
  onClick,
  ...props
}) => {
  const { t } = useI18nProvider(`shared.ui.MultipleExportButton`)

  const count = selected.isAllSelected ? totalCount : selected.totalCount

  const handleClick = useCallback(() => {
    const ids = selected.isAllSelected ? undefined : selected.data.map(({ id }) => id)

    onClick(ids)
  }, [onClick, selected.data, selected.isAllSelected])

  return (
    <Button iconComponent={<DownloadIcon />} size="large" onClick={handleClick} {...props}>
      {t('text', { count, totalCount })}
    </Button>
  )
}
