import type { DataTableColumnType } from '@ecom-web/react-backoffice-ui'
import { useMemo } from 'react'

import type { SrmSortByContractsInput } from 'src/__generated__/globalTypes'
import { ContractStatusBadge, type GetContractsFragment } from 'src/entities/Contract'
import { getDateCell } from 'src/shared/lib/getDateCell'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ArrayCell } from 'src/shared/ui/ArrayCell/ArrayCell'
import { CitiesCell } from 'src/shared/ui/CitiesCell'

import { I18N_ROOT_KEY } from '../config/consts'
import { WarningsCell } from '../ui/WarningsCell/WarningsCell'

import styles from './useDataTableColumns.scss'

export type UseDataTableColumnsHookType = (params: {
  isWarningsVisible: boolean
}) => DataTableColumnType<GetContractsFragment, SrmSortByContractsInput>[]

export const useDataTableColumns: UseDataTableColumnsHookType = ({ isWarningsVisible }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  return useMemo(
    () => [
      ...(isWarningsVisible
        ? ([
            {
              name: 'warnings',
              className: styles.WarningsCell,
              renderBodyCell: (_, { hasWarnings }) => <WarningsCell hasWarnings={hasWarnings} />,
            },
          ] as DataTableColumnType<GetContractsFragment, SrmSortByContractsInput>[])
        : []),
      {
        name: 'name',
        title: t('columns.name'),
        cellDataPath: 'name',
        cellType: 'name',
        withTextOverflow: true,
        tooltipPlacement: 'top',
      },
      {
        name: 'supplier',
        title: t('columns.supplier'),
        cellDataPath: 'supplier.name',
        cellType: 'name',
        withTextOverflow: true,
        tooltipPlacement: 'top',
      },
      {
        name: 'city',
        title: t('columns.cities'),
        cellType: 'city',
        renderBodyCell: (_, { cities }) =>
          cities?.length ? <CitiesCell cities={cities.map(({ name }) => name)} /> : null,
      },
      {
        name: 'category',
        title: t('columns.categories'),
        cellType: 'city',
        renderBodyCell: (_, { productCategories }) =>
          productCategories?.length ? <ArrayCell items={productCategories.map(({ name }) => name)} /> : null,
      },
      {
        name: 'startDate',
        title: t('columns.validFrom'),
        cellDataPath: 'startDate',
        isSortable: true,
        sortName: 'startDate',
        cellType: 'date',
        renderBodyCell: (_, { startDate }) => getDateCell(startDate),
      },
      {
        name: 'endDate',
        title: t('columns.validTo'),
        cellDataPath: 'endDate',
        isSortable: true,
        sortName: 'endDate',
        cellType: 'date',
        renderBodyCell: (_, { endDate }) => getDateCell(endDate),
      },
      {
        name: 'status',
        title: t('columns.status'),
        cellDataPath: 'status',
        cellType: 'status',
        renderBodyCell: (_, { status }) => <ContractStatusBadge status={status} />,
      },
    ],
    [isWarningsVisible, t],
  )
}
