import type { DataTableColumnType } from '@ecom-web/react-backoffice-ui'
import { useMemo } from 'react'

import type { SrmSortByExtendedUsersInput } from 'src/__generated__/globalTypes'
import { type ExtendedUserFragment, UserStatusBadge } from 'src/entities/User'
import { getDateCell } from 'src/shared/lib/getDateCell'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'
import { ProductCategoriesCell } from '../../ui/ProductCategoriesCell'

import styles from './useDataTableColumns.scss'

type ColumnsType = DataTableColumnType<ExtendedUserFragment, SrmSortByExtendedUsersInput>[]
type UseDataTableColumnsType = () => ColumnsType

export const useDataTableColumns: UseDataTableColumnsType = () => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UsersTable.headers`)
  const { t: tUserEntity } = useI18nProvider('entities.User')

  return useMemo<ColumnsType>(
    () => [
      {
        name: 'status',
        title: t('status'),
        renderBodyCell: (_, { statusCode }) => <UserStatusBadge status={statusCode} />,
        cellType: 'status',
        isSortable: true,
        sortName: 'statusCode',
      },
      {
        name: 'name',
        title: t('name'),
        cellType: 'name',
        withTextOverflow: true,
        tooltipPlacement: 'top',
        renderBodyCell: (_, { firstName, middleName, lastName }) =>
          `${lastName} ${firstName} ${middleName ?? ''}`.trim(),
      },
      {
        name: 'role',
        title: t('role'),
        renderBodyCell: (_, { roleCode }) => tUserEntity(`UserRoleCodeMap.${roleCode}`),
        isHiddable: true,
        className: styles.RoleColumn,
      },
      {
        name: 'categories',
        title: t('categories'),
        renderBodyCell: (_, { productCategories, roleCode }) => (
          <ProductCategoriesCell productCategories={productCategories} roleCode={roleCode} />
        ),
        isHiddable: true,
        className: styles.CategoriesColumn,
      },
      {
        name: 'createdAt',
        title: t('createdAt'),
        cellType: 'date',
        renderBodyCell: (_, { createdAt }) => getDateCell(createdAt),
        isSortable: true,
        sortName: 'createdAt',
        isHiddable: true,
      },
    ],
    [t, tUserEntity],
  )
}
