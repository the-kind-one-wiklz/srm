import { DataTable, Flex } from '@ecom-web/react-backoffice-ui'
import classNames from 'classnames'
import { type FC, useCallback } from 'react'

import { useSrmUserChangesQuery } from 'src/entities/User/api/getUserChanges/__generated__/getUserChanges'
import { useUserChangesDataTableColumns } from 'src/pages/Users/model/useUserChangesDataTableColumns/useUserChangesDataTableColumns'

import styles from './UserChangesTable.scss'

interface UserChangesTablePropsType {
  userId: string
}

export const UserChangesTable: FC<UserChangesTablePropsType> = ({ userId }) => {
  const { data, loading } = useSrmUserChangesQuery({
    variables: {
      userId,
    },
    fetchPolicy: 'network-only',
  })

  const columns = useUserChangesDataTableColumns()
  const rowClassNameProvider = useCallback(() => styles.Row, [])

  return (
    <Flex className={styles.DataTable}>
      <Flex className={classNames(styles.ScrollTable, loading && styles.ScrollTableLoading)}>
        <DataTable
          isTableWithOutline
          columns={columns}
          data={data?.srmUserChanges ?? []}
          isLoading={loading}
          rowClassNameProvider={rowClassNameProvider}
          showTotalCount={false}
          totalCount={data?.srmUserChanges.length}
          verticalAlign="top"
        />
      </Flex>
    </Flex>
  )
}
