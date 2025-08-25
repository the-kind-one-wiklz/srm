import { DEFAULT_XLSX_VALIDATION_RULES, type XlsxValidationRulesType } from '@ecom-web/react-backoffice-ui'
import _round from 'lodash/round'
import { useMemo } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY, ROUND_PRICE_PRECISION } from '../config/consts'
import type { ColumnKeysType } from '../config/types'

export const useExcelRules = (): XlsxValidationRulesType<ColumnKeysType> => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  return useMemo(
    () => [
      {
        columnKey: 'product_guid',
        columnName: t('excelHeaders.GUID'),
        entityName: t('excelHeaders.GUID'),
        rules: [DEFAULT_XLSX_VALIDATION_RULES.REQUIRED],
      },
      {
        columnKey: 'price',
        columnName: t('excelHeaders.price'),
        entityName: t('excelHeaders.price'),
        rules: [
          DEFAULT_XLSX_VALIDATION_RULES.REQUIRED,
          DEFAULT_XLSX_VALIDATION_RULES.FLOAT,
          {
            validator: (price = '') => parseFloat(price) !== 0,
            type: 'PRICE_EQUALS_ZERO',
          },
          {
            validator: (price = '') => _round(parseFloat(price), ROUND_PRICE_PRECISION) !== 0,
            type: 'ROUNDED_PRICE_EQUALS_ZERO',
          },
        ],
      },
    ],
    [t],
  )
}
