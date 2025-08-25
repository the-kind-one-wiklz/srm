import { Flex, GappedFlex } from '@ecom-web/react-backoffice-ui'
import { type FC, type MouseEventHandler, useCallback, useMemo } from 'react'
import { useFormContext } from 'react-hook-form'

import type { PriceListFragment } from 'src/entities/PriceList'
import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'
import { formatPrice } from 'src/shared/lib/formatPrice'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { InputFormErrorTooltipField } from 'src/shared/ui/InputFormErrorTooltipField'

import { I18N_ROOT_KEY } from '../../config/consts'

import { WarningIcon } from './WarningIcon/WarningIcon'

interface RegularPriceCellPropsType {
  isWarningsVisible: boolean
  priceListPositionId: string
  prices: PriceListPositionFragment['prices']
  priceListsGeo: PriceListFragment['priceListsGeo']
}

export const RegularPriceCell: FC<RegularPriceCellPropsType> = ({
  isWarningsVisible,
  priceListPositionId,
  prices,
  priceListsGeo,
}) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  const { watch } = useFormContext<PriceListPositionFragment>()
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  const activeId = watch('prices')?.[0]?.priceListPositionId ?? '0'

  const stopPropagation: MouseEventHandler<HTMLDivElement> = useCallback((e) => e.stopPropagation(), [])

  const priceRules = useMemo(
    () => ({
      validate: (price: string) => {
        const priceStr = price.toString()
        const precision = priceStr.includes('.') ? (priceStr.split('.')[1]?.length ?? 0) : 0

        if (precision > 2) {
          return t('errors.formatPrice')
        }

        return true
      },
    }),
    [t],
  )

  if (priceListPositionId === activeId) {
    return (
      <Flex onClick={stopPropagation}>
        <InputFormErrorTooltipField
          className="input-control_compact input-control_to-right"
          fieldClassName="field_priority"
          name="prices[0].price"
          rules={priceRules}
          type="number"
        />
      </Flex>
    )
  }

  return (
    <GappedFlex alignItems="center" gapSize="small">
      {isWarningsVisible && <WarningIcon priceListsGeo={priceListsGeo} prices={prices} />}
      {formatPrice(prices[0]?.price ?? 0)}
    </GappedFlex>
  )
}
