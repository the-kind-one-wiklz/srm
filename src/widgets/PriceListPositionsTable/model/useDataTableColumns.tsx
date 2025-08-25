import { type DataTableColumnType, EMPTY_SYMBOL, GappedFlex } from '@ecom-web/react-backoffice-ui'
import { useMemo } from 'react'

import type { PriceListFragment } from 'src/entities/PriceList'
import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'
import { getDateString } from 'src/shared/lib/getDateString'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'
import { ControlCell } from '../ui/ControlCell'
import { GuidCell } from '../ui/GuidCell'
import { HistoryIcon } from '../ui/HistoryIcon/HistoryIcon'
import { PriceCell } from '../ui/PriceCell/PriceCell'

import styles from './useDataTableColumns.scss'

type DataTableColumnsType = DataTableColumnType<PriceListPositionFragment>[]

type UseDataTableColumnsType = (options: {
  canEdit: boolean
  isMpsh: boolean
  isPromo: boolean
  isPromoImport: boolean
  isWarningsVisible: boolean
  priceListsGeo: PriceListFragment['priceListsGeo']
}) => DataTableColumnsType

export const useDataTableColumns: UseDataTableColumnsType = ({
  canEdit,
  isMpsh,
  isPromo,
  isPromoImport,
  isWarningsVisible,
  priceListsGeo,
}) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  const baseColumns = useMemo<DataTableColumnsType>(
    () => [
      {
        name: 'guid',
        title: t('headers.id'),
        cellType: 'date',
        renderBodyCell: (_, { prices, product: { id: productId } }) => (
          <GuidCell priceListPositionId={prices[0]?.priceListPositionId ?? ''} productId={productId} />
        ),
      },
      {
        name: 'productName',
        title: t('headers.name'),
        cellDataPath: 'product.name',
        className: styles.Column,
        withTextOverflow: true,
        tooltipPlacement: 'top',
      },
      {
        name: 'manufacturer',
        title: t('headers.manufacturer'),
        cellDataPath: 'product.manufacturer.name',
        className: styles.Column,
        withTextOverflow: true,
        tooltipPlacement: 'top',
        isHidden: true,
        isHiddable: true,
      },
      {
        name: 'changes',
        title: t('headers.change'),
        cellType: 'date',
        renderBodyCell: (_, { prices }) => {
          const date = prices[0]?.deletedAt ?? prices[0]?.priceHistory[0]?.createdAt

          return (
            <GappedFlex alignItems="center" gapSize="small">
              {date ? getDateString(date) : EMPTY_SYMBOL}
              <HistoryIcon isPromoImport={isPromoImport} prices={prices} />
            </GappedFlex>
          )
        },
        isHiddable: true,
      },
      {
        // name и cellDataPath разные из-за того, что колонки берутся из localStorage
        // (ключ: PRICE_LIST_POSITIONS_TABLE_COLUMNS_STATE)
        // TODO: нужно проверить починена ли реализация useColumnsState в BackofficeUI
        // после перехода на свежую версию
        name: 'price',
        title: isPromoImport || isPromo ? t('headers.promoPrice') : t('headers.price'),
        cellDataPath: 'prices',
        cellType: 'img',
        renderBodyCell: (_, { prices }) => (
          <PriceCell
            isPromoImport={isPromoImport}
            isWarningsVisible={isWarningsVisible}
            priceListsGeo={priceListsGeo}
            prices={prices}
          />
        ),
      },
    ],
    [t, isPromo, isPromoImport, isWarningsVisible, priceListsGeo],
  )

  const managerColumns = useMemo<DataTableColumnsType>(
    () => [
      {
        name: 'control',
        cellType: 'controls',
        renderBodyCell: (_, data) => (data.prices[0]?.deletedAt ? '' : <ControlCell data={data} />),
        bodyCellWrap: true,
        bodyCellAlign: 'right',
        isImplementationColumn: true,
      },
    ],
    [],
  )

  return useMemo(() => {
    if (canEdit && !isPromoImport && !isMpsh) {
      return [...baseColumns, ...managerColumns]
    }

    return baseColumns
  }, [baseColumns, canEdit, isMpsh, isPromoImport, managerColumns])
}
