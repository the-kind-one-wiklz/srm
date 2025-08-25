import type { OperationVariables } from '@apollo/client'
import { type UsePaginationQueryPropsType, usePaginationQuery } from '@ecom-web/react-gql'

export const generateUsePaginationQuery = <TQuery extends object, TVariables extends OperationVariables, TFragment>({
  name,
  query,
}: Pick<UsePaginationQueryPropsType<TQuery, TVariables>, 'name' | 'query'>) => {
  return (options?: Partial<UsePaginationQueryPropsType<TQuery, TVariables>>) =>
    usePaginationQuery<TQuery, TVariables, TFragment>({
      query,
      name,
      ...options,
    })
}
