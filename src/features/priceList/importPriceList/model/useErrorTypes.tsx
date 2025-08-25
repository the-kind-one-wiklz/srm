import type { ImportErrorTypesType } from '@ecom-web/react-backoffice-ui'
import _round from 'lodash/round'

import { SrmErrorCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY, ROUND_PRICE_PRECISION } from '../config/consts'
import type { ColumnKeysType, ValidationErrorsType } from '../config/types'

const DISPLAY_PAYLOAD_COUNT = 5

export const useErrorTypes = (): ImportErrorTypesType<ValidationErrorsType, ColumnKeysType> => {
  const { I18n } = useI18nProvider(`${I18N_ROOT_KEY}.ImportErrors.ValidationError`)

  return {
    [SrmErrorCode.PRODUCT_NOT_FOUND]: {
      columnKey: 'product_guid',
      withoutSubTitle: true,
      renderRow: (row: { number: number; payload?: { product_guid: string } }) => (
        <I18n path="types.PRODUCT_NOT_FOUND.row" values={{ guid: row.payload?.product_guid, row: row.number }} />
      ),
    },
    [SrmErrorCode.DUPLICATE_PRODUCT_GUID]: {
      columnKey: 'product_guid',
      withoutSubTitle: true,
      renderRow: (row: { number: number; payload: { value: string; rows: string[] } }) => {
        const rowsCount = row.payload.rows.length
        const shouldTruncateRows = rowsCount > DISPLAY_PAYLOAD_COUNT
        const rows = shouldTruncateRows ? row.payload.rows.slice(0, DISPLAY_PAYLOAD_COUNT) : row.payload.rows
        const formattedRows = rows.join(', ')

        return (
          <>
            <I18n
              path="types.DUPLICATE_PRODUCT_GUID.row"
              values={{
                value: row.payload.value,
                rows: formattedRows,
              }}
            />
            {shouldTruncateRows && <I18n path="andMore" values={{ count: rowsCount - DISPLAY_PAYLOAD_COUNT }} />}
          </>
        )
      },
    },
    PRICE_ROUNDING: {
      columnKey: 'price',
      renderRow: (row: { number: number; payload: { value: string } }) => {
        const value = parseFloat(row.payload.value)
        const roundedValue = _round(value, ROUND_PRICE_PRECISION)

        return (
          <I18n
            path="types.PRICE_ROUNDING.row"
            values={{
              value: value.toLocaleString(undefined, {
                maximumFractionDigits: 10,
              }),
              rows: row.number,
              roundedValue: roundedValue.toLocaleString(undefined, {
                minimumFractionDigits: ROUND_PRICE_PRECISION,
              }),
            }}
          />
        )
      },
    },
    PRICE_EQUALS_ZERO: {
      columnKey: 'price',
    },
    ROUNDED_PRICE_EQUALS_ZERO: {
      columnKey: 'price',
    },
  }
}
