import { Flex, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { type FC, type MouseEventHandler, useCallback, useMemo } from 'react'

import { type SrmMissingRegularPriceData, SrmWarningCode } from 'src/__generated__/globalTypes'
import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'
import { MissingRegularPriceIcon } from 'src/shared/ui/warningIcons/MissingRegularPriceIcon/MissingRegularPriceIcon'

import { I18N_ROOT_KEY } from '../../config/consts'

interface PromoWarninIconPropsType {
  prices: PriceListPositionFragment['prices']
}

export const PromoWarningIcon: FC<PromoWarninIconPropsType> = ({ prices }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  const { cities, isLoading } = useDarkstoreCitiesMap()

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
  const missingPriceCities = warningData.cities.map(({ name }) => name)

  const tooltipMessage = isLoading ? (
    t('warnings.emptyPriceLoading')
  ) : (
    <Text as="div">
      {t('warnings.emptyPrice', {
        missingPriceCities: missingPriceCities.length.toString(),
        count: cities?.length ?? 0,
      })}
      {missingPriceCities.map((city) => (
        <Text as="span" key={city}>
          {city}
        </Text>
      ))}
    </Text>
  )

  return (
    <Tooltip content={tooltipMessage} placement="top" onClick={stopPropagation}>
      <Flex>
        <MissingRegularPriceIcon />
      </Flex>
    </Tooltip>
  )
}
