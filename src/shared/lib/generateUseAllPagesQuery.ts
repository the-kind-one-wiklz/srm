import type { OperationVariables } from '@apollo/client'
import { type UseLazyEachPageQueryPropsType, useLazyEachPageQuery } from '@ecom-web/react-gql'

export const generateUseAllPagesQuery = <
  TQuery extends Record<string, unknown>,
  TVariables extends OperationVariables,
>({
  query,
}: Pick<UseLazyEachPageQueryPropsType<TQuery, TVariables>, 'query'>) => {
  return (options?: Omit<UseLazyEachPageQueryPropsType<TQuery, TVariables>, 'query'>) =>
    useLazyEachPageQuery<TQuery, TVariables>({
      query,
      ...options,
    })
}
