import { DataTable } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'

import { SrmPriceListStatus } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'

import { useHistoryDataTableColumns } from '../../model/useHistoryDataTableColumns'

import styles from './HistoryTable.scss'

interface HistoryTablePropsType {
  isMpsh?: boolean
  docCreatedAt: PriceListFragment['docCreatedAt']
  history: PriceListFragment['statusHistory']
  isPromoImport: boolean
}

export const HistoryTable: FC<HistoryTablePropsType> = ({ isMpsh, docCreatedAt, history, isPromoImport }) => {
  const columns = useHistoryDataTableColumns({ isMpsh, isPromoImport })

  const data = useMemo(
    () =>
      history.map((historyItem) => ({
        ...historyItem,
        createdAt:
          isMpsh && historyItem.status === SrmPriceListStatus.AWAITING_APPROVAL && docCreatedAt
            ? docCreatedAt
            : historyItem.createdAt,
      })),
    [docCreatedAt, history, isMpsh],
  )
  const rowClassNameProvider = useCallback(() => styles.Row, [])

  return (
    <DataTable
      columns={columns}
      data={data}
      rowClassNameProvider={rowClassNameProvider}
      showTotalCount={false}
      verticalAlign="top"
    />
  )
}
