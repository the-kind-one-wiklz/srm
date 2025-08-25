import { Button, type ButtonPropsType } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as DownloadIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/download_default.svg'
import { type FC, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'
import type { FiltersType } from '../config/types'
import { useExportPriceLists } from '../lib/useExportPriceLists'

export type ExportPriceListsButtonPropsType = ButtonPropsType & {
  filters: FiltersType
}

export const ExportPriceListsButton: FC<ExportPriceListsButtonPropsType> = ({ filters, ...props }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const { exportPriceLists } = useExportPriceLists()

  const handleClick = useCallback(() => exportPriceLists(filters), [exportPriceLists, filters])

  return (
    <Button color="secondary" iconComponent={<DownloadIcon />} size="medium" onClick={handleClick} {...props}>
      {t('buttonText')}
    </Button>
  )
}
