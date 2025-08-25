import { Flex, GappedFlex, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'
import { ReactComponent as InfoIcon } from 'src/shared/icons/info.svg'
import { formatPrice } from 'src/shared/lib/formatPrice'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'

import styles from './PromoPriceCell.scss'
import { PromoWarningIcon } from './PromoWarningIcon'

interface PromoPriceCellPropsType {
  prices: PriceListPositionFragment['prices']
  isWarningsVisible: boolean
}

export const PromoPriceCell: FC<PromoPriceCellPropsType> = ({ prices, isWarningsVisible }) => {
  const { t, I18n } = useI18nProvider(`${I18N_ROOT_KEY}.PriceCell`)

  const deletedPrices = prices.filter((price) => Boolean(price.deletedAt))
  const actualPricesCount = prices.length - deletedPrices.length

  return (
    <GappedFlex alignItems="center" gapSize="small">
      {isWarningsVisible && <PromoWarningIcon prices={prices} />}
      {Boolean(actualPricesCount) && (
        <I18n
          path={deletedPrices.length ? 'multiplePricesWithCanceledPrices' : 'multiplePrices'}
          values={{
            count: actualPricesCount,
            price: formatPrice(prices[0]?.price ?? 0),
          }}
        />
      )}

      {Boolean(deletedPrices.length) &&
        t('deletedPrices', { count: deletedPrices.length, price: formatPrice(deletedPrices[0]?.price ?? 0) })}
      {prices.length > 1 && (
        <Tooltip
          content={
            <Flex className={styles.TooltipContent} flexDirection="column">
              <I18n path="promoPriceTooltipTitle" />
              <ul className={styles.List}>
                {prices.map(({ price, priceListPositionId, deletedAt }) => {
                  return (
                    <li className={styles.ListItem} key={`${priceListPositionId}-${price}`}>
                      <Text>{deletedAt ? t('deletedPrices', { price }) : formatPrice(price)}</Text>
                    </li>
                  )
                })}
              </ul>
            </Flex>
          }
          placement="top-end"
        >
          <InfoIcon className={styles.InfoIcon} />
        </Tooltip>
      )}
    </GappedFlex>
  )
}
