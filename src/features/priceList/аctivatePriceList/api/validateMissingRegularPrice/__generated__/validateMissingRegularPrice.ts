/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ValidateMissingRegularPriceQueryVariables = Types.Exact<{
  priceListId: Types.Scalars['UUID']['input']
}>

export type ValidateMissingRegularPriceQuery = {
  __typename?: 'Query'
  srmValidateMissingRegularPrice: { __typename?: 'SrmValidateMissingRegularPrice'; isValid: boolean }
}

export const ValidateMissingRegularPriceDocument = gql`
  query validateMissingRegularPrice($priceListId: UUID!) {
    srmValidateMissingRegularPrice(priceListId: $priceListId) {
      isValid
    }
  }
`

/**
 * __useValidateMissingRegularPriceQuery__
 *
 * To run a query within a React component, call `useValidateMissingRegularPriceQuery` and pass it any options that fit your needs.
 * When your component renders, `useValidateMissingRegularPriceQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useValidateMissingRegularPriceQuery({
 *   variables: {
 *      priceListId: // value for 'priceListId'
 *   },
 * });
 */
export function useValidateMissingRegularPriceQuery(
  baseOptions: Apollo.QueryHookOptions<ValidateMissingRegularPriceQuery, ValidateMissingRegularPriceQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<ValidateMissingRegularPriceQuery, ValidateMissingRegularPriceQueryVariables>(
    ValidateMissingRegularPriceDocument,
    options,
  )
}
export function useValidateMissingRegularPriceLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    ValidateMissingRegularPriceQuery,
    ValidateMissingRegularPriceQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<ValidateMissingRegularPriceQuery, ValidateMissingRegularPriceQueryVariables>(
    ValidateMissingRegularPriceDocument,
    options,
  )
}
export function useValidateMissingRegularPriceSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<
    ValidateMissingRegularPriceQuery,
    ValidateMissingRegularPriceQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<ValidateMissingRegularPriceQuery, ValidateMissingRegularPriceQueryVariables>(
    ValidateMissingRegularPriceDocument,
    options,
  )
}
export type ValidateMissingRegularPriceQueryHookResult = ReturnType<typeof useValidateMissingRegularPriceQuery>
export type ValidateMissingRegularPriceLazyQueryHookResult = ReturnType<typeof useValidateMissingRegularPriceLazyQuery>
export type ValidateMissingRegularPriceSuspenseQueryHookResult = ReturnType<
  typeof useValidateMissingRegularPriceSuspenseQuery
>
export type ValidateMissingRegularPriceQueryResult = Apollo.QueryResult<
  ValidateMissingRegularPriceQuery,
  ValidateMissingRegularPriceQueryVariables
>
