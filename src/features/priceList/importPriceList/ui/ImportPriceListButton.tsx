import { Button, type ButtonPropsType, Tooltip, useToggleState } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as UploadIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/upload_default.svg'
import type { FC } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'
import type { HandleImportType } from '../config/types'

import { ImportPriceListAside } from './ImportPriceListAside/ImportPriceListAside'

export interface ImportPriceListButtonPropsType
  extends Pick<ButtonPropsType, 'color' | 'size' | 'className' | 'disabled'> {
  contractId: string
  contractEndDate?: string | null
  disabledTooltip?: string
  onImport: HandleImportType
}

export const ImportPriceListButton: FC<ImportPriceListButtonPropsType> = ({
  contractId,
  contractEndDate,
  disabled,
  disabledTooltip,
  onImport,
  ...props
}) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const { value: isAsideVisible, on: openAside, off: closeAside } = useToggleState(false)

  const button = (
    <Button disabled={disabled} iconComponent={<UploadIcon />} onClick={openAside} {...props}>
      {t('button')}
    </Button>
  )

  return (
    <>
      {disabledTooltip && disabled ? (
        <Tooltip content={disabledTooltip} placement="bottom">
          {button}
        </Tooltip>
      ) : (
        button
      )}
      {isAsideVisible && (
        <ImportPriceListAside
          contractEndDate={contractEndDate}
          contractId={contractId}
          onClose={closeAside}
          onImport={onImport}
        />
      )}
    </>
  )
}
