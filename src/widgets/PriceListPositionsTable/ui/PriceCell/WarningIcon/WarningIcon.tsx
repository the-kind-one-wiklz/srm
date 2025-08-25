import { Flex, Tooltip } from '@ecom-web/react-backoffice-ui'
import { type FC, type MouseEventHandler, useCallback, useMemo } from 'react'

import { SrmDeliverySchemaCode, type SrmMissingRegularPriceData, SrmWarningCode } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'
import { MissingRegularPriceIcon } from 'src/shared/ui/warningIcons/MissingRegularPriceIcon/MissingRegularPriceIcon'

import { DarkstoresContent } from './DarkstoresContent'
import { DcContent } from './DcContent'

interface WarningIconPropsType {
  prices: PriceListPositionFragment['prices']
  priceListsGeo: PriceListFragment['priceListsGeo']
  isPromoImport?: boolean
}

export const WarningIcon: FC<WarningIconPropsType> = ({ prices, priceListsGeo }) => {
  const stopPropagation = useCallback<MouseEventHandler<HTMLDivElement>>((e) => {
    e.stopPropagation()
  }, [])

  const missingRegularPriceWarning = useMemo(
    () =>
      prices
        .flatMap(({ warnings }) => warnings)
        .find((warning) => {
          return warning.code === SrmWarningCode.MISSING_REGULAR_PRICE
        }),
    [prices],
  )

  if (!missingRegularPriceWarning) {
    return null
  }

  const warningData = missingRegularPriceWarning.data as SrmMissingRegularPriceData

  let content

  if (warningData.deliverySchemaCode === SrmDeliverySchemaCode.DARKSTORE) {
    content = <DarkstoresContent priceListsGeo={priceListsGeo} warningData={warningData} />
  }

  if (warningData.deliverySchemaCode === SrmDeliverySchemaCode.DISTRIBUTION_CENTER) {
    content = <DcContent priceListsGeo={priceListsGeo} warningData={warningData} />
  }

  return (
    <Tooltip content={content} placement="top" onClick={stopPropagation}>
      <Flex>
        <MissingRegularPriceIcon />
      </Flex>
    </Tooltip>
  )
}
