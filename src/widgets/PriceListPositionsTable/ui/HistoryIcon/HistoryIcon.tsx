import { Flex, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as CancelIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/cancel_default_fill.svg'
import { type FC, type ReactElement, useCallback } from 'react'

import { SrmPriceChangeActionCode } from 'src/__generated__/globalTypes'
import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'
import { ReactComponent as InfoIcon } from 'src/shared/icons/info.svg'
import { formatPrice } from 'src/shared/lib/formatPrice'
import { getAuthorName } from 'src/shared/lib/getAuthorName'
import { getDateString } from 'src/shared/lib/getDateString'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'

import styles from './HistoryIcon.scss'

interface HistoryIconPropsType {
  isPromoImport?: boolean
  prices: PriceListPositionFragment['prices']
}

export const HistoryIcon: FC<HistoryIconPropsType> = ({ isPromoImport, prices }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.HistoryIcon`)

  const renderPromoContent = useCallback(() => {
    const result: ReactElement[] = []

    result.push(
      <Text isBold>
        {t(prices.every(({ deletedAt }) => Boolean(deletedAt)) ? 'promo.removeTitle' : 'promo.title')}
      </Text>,
    )

    prices.forEach(({ priceHistory, price }, index) => {
      result.push(
        <>
          {Boolean(index) && <br />}
          <Text isBold>
            {t('promo.priceText', {
              price: formatPrice(price),
            })}
          </Text>
        </>,
      )

      priceHistory.forEach(({ createdAt, typeCode }) => {
        result.push(
          <Text>
            {t('promo.actionText', {
              dateString: getDateString(createdAt),
              action: t(`promo.actionsMap.${typeCode}`),
            })}
          </Text>,
        )
      })
    })

    return result
  }, [prices, t])

  const renderContent = useCallback(() => {
    const result: ReactElement[] = []

    if (!prices[0]) {
      return result
    }

    const { deletedAt, deletedBy, priceHistory } = prices[0]

    result.push(
      <Text isBold key={deletedAt ? 'removeTitle' : 'title'}>
        {t(deletedAt ? 'removeTitle' : 'title')}
      </Text>,
    )

    if (deletedAt) {
      result.push(
        <Text key="remove-text">
          {t('actionText', {
            dateString: getDateString(deletedAt),
            name: deletedBy ? getAuthorName(deletedBy) : undefined,
            price: formatPrice(priceHistory[0]?.value ?? 0),
          })}
        </Text>,
      )
    }

    priceHistory.forEach(({ createdAt, createdBy, value, typeCode }, index) => {
      if (typeCode !== SrmPriceChangeActionCode.CANCELLED) {
        result.push(
          <Text key={`actionText-${index}`}>
            {t('actionText', {
              dateString: getDateString(createdAt),
              name: createdBy ? getAuthorName(createdBy) : '',
              price: formatPrice(value),
            })}
          </Text>,
        )
      }
    })

    return result
  }, [prices, t])

  if (prices.flatMap((price) => price.priceHistory).length < 2 && !prices[0]?.deletedAt && !isPromoImport) {
    return null
  }

  const showCancelIcon = prices.every((price) => price.deletedAt)

  return (
    <Tooltip
      content={<Flex flexDirection="column">{(isPromoImport ? renderPromoContent : renderContent)()}</Flex>}
      placement="top"
    >
      {showCancelIcon ? <CancelIcon className={styles.CancelIcon} /> : <InfoIcon className={styles.HistoryIcon} />}
    </Tooltip>
  )
}
