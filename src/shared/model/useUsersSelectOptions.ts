import type { SelectOptionType } from '@ecom-web/react-backoffice-ui'
import { useMemo } from 'react'

import { useGetUsersQuery } from '../api/getUsers/__generated__/getUsers'
import { getUserName } from '../lib/getUserName'

type UseUsersSelectOptionsType = (params: { searchQuery?: string }) => {
  options: SelectOptionType<string>[]
  loading: boolean
}

export const useUsersSelectOptions: UseUsersSelectOptionsType = ({ searchQuery }) => {
  const { data, loading } = useGetUsersQuery({
    variables: {
      searchQuery: searchQuery || undefined,
    },
  })

  const options = useMemo(
    () =>
      data?.srmUsers.map(({ id, firstName, lastName }) => ({
        label: getUserName({ firstName, lastName }),
        value: id,
      })) ?? [],
    [data],
  )

  return useMemo(() => ({ options, loading }), [loading, options])
}
