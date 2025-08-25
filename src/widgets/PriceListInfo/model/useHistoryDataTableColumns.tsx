import type { DataTableColumnType } from '@ecom-web/react-backoffice-ui'

import { SrmPriceListStatus } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import { getAuthorName } from 'src/shared/lib/getAuthorName'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { DateAndTimeCell } from 'src/shared/ui/DateAndTimeCell'

import { I18N_ROOT_KEY } from '../config/consts'
import { ChangeTypeCell } from '../ui/ChangeTypeCell/ChangeTypeCell'

import styles from './useHistoryDataTableColumns.scss'

type UseHistoryDataTableColumnsType = (params: {
  isMpsh?: boolean
  isPromoImport: boolean
}) => DataTableColumnType<PriceListFragment['statusHistory'][number]>[]

export const useHistoryDataTableColumns: UseHistoryDataTableColumnsType = ({ isMpsh, isPromoImport }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.history`)

  return [
    {
      name: 'type',
      title: t('type'),
      className: styles.TypeColumn,
      renderBodyCell: (_, { status, reason }) => (
        <ChangeTypeCell isPromoImport={isPromoImport} reason={reason} status={status} />
      ),
    },
    {
      name: 'createdBy',
      title: t('createdBy'),
      cellType: 'name',
      renderBodyCell: (_, { createdBy, status, reason }) =>
        !createdBy || (status === SrmPriceListStatus.CANCELED && reason && !isMpsh)
          ? t('systemChange')
          : getAuthorName(createdBy),
      withTextOverflow: true,
      tooltipPlacement: 'top',
    },
    {
      name: 'createdAt',
      title: t('createdAt'),
      cellType: 'date',
      renderBodyCell: (_, { createdAt }) => {
        if (!createdAt) {
          return null
        }

        return <DateAndTimeCell date={createdAt} />
      },
    },
  ]
}
