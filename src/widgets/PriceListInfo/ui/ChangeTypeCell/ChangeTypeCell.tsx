import { Flex, GappedFlex, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as InfoSquareIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/ico_info_square.svg'
import type { FC } from 'react'

import type { SrmPriceListStatus, SrmPriceListStatusChangeReason } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'

import styles from './ChangeTypeCell.scss'

interface ChangeTypeCellPropsType {
  status: SrmPriceListStatus
  isPromoImport: boolean
  reason?: SrmPriceListStatusChangeReason | null
}

export const ChangeTypeCell: FC<ChangeTypeCellPropsType> = ({ reason, status, isPromoImport }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.history`)

  return (
    <GappedFlex alignItems="center" gapSize="xsmall">
      <Text>{t(`statusMap.${status}`)}</Text>

      {reason && !isPromoImport && (
        <Tooltip
          content={
            <div>
              <Text isBold>{t('reasonTooltipTitle')}</Text>
              <Text>{t(`reasonMap.${reason}`)}</Text>
            </div>
          }
          placement="top-start"
        >
          <Flex alignItems="center" className={styles.IconContainer} justifyContent="center">
            <InfoSquareIcon className={styles.ReasonIcon} />
          </Flex>
        </Tooltip>
      )}
    </GappedFlex>
  )
}
