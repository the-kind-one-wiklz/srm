import type { DataTableColumnType } from '@ecom-web/react-backoffice-ui'

import type { SrmUserChangesQuery } from 'src/entities/User/api/getUserChanges/__generated__/getUserChanges'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { DateAndTimeCell } from 'src/shared/ui/DateAndTimeCell'

import { I18N_ROOT_KEY } from '../../config/consts'
import { ChangeTypeCell } from '../../ui/ChangeTypeCell/ChangeTypeCell'

import styles from './useUserChangesDataTableColumns.scss'

type UseUserChangesDataTableColumnsType = () => DataTableColumnType<SrmUserChangesQuery['srmUserChanges'][number]>[]

export const useUserChangesDataTableColumns: UseUserChangesDataTableColumnsType = () => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UserAside.history`)

  return [
    {
      name: 'type',
      title: t('type'),
      renderBodyCell: (_, { userChanges }, rowIndex, { totalCount = 0 }) => (
        <ChangeTypeCell isLastChangesGroup={rowIndex === totalCount - 1} userChanges={userChanges} />
      ),
    },
    {
      name: 'changedByUser',
      title: t('changedByUser'),
      cellType: 'name',
      className: styles.createdBy,
      withTextOverflow: true,
      tooltipPlacement: 'top',
      renderBodyCell: (_, { changedByUser }) => {
        return changedByUser
          ? `${changedByUser.lastName} ${changedByUser.firstName} ${changedByUser.middleName ?? ''}`.trim()
          : t('systemChange')
      },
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
