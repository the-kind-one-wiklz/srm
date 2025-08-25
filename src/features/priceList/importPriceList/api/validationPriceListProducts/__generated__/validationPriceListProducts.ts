/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import * as Apollo from '@apollo/client'
const defaultOptions = {} as const
export type ValidationPriceListProductsQueryVariables = Types.Exact<{
  products: Array<Types.SrmValidatePriceListProductsInput> | Types.SrmValidatePriceListProductsInput
}>

export type ValidationPriceListProductsQuery = {
  __typename?: 'Query'
  srmValidatePriceListProducts: Array<{
    __typename?: 'SrmValidatePriceListProducts'
    productGuid: string
    rowNumber: string
    isValid: boolean
  }>
}

export const ValidationPriceListProductsDocument = gql`
  query validationPriceListProducts($products: [SrmValidatePriceListProductsInput!]!) {
    srmValidatePriceListProducts(products: $products) {
      productGuid
      rowNumber
      isValid
    }
  }
`

/**
 * __useValidationPriceListProductsQuery__
 *
 * To run a query within a React component, call `useValidationPriceListProductsQuery` and pass it any options that fit your needs.
 * When your component renders, `useValidationPriceListProductsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useValidationPriceListProductsQuery({
 *   variables: {
 *      products: // value for 'products'
 *   },
 * });
 */
export function useValidationPriceListProductsQuery(
  baseOptions: Apollo.QueryHookOptions<ValidationPriceListProductsQuery, ValidationPriceListProductsQueryVariables>,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useQuery<ValidationPriceListProductsQuery, ValidationPriceListProductsQueryVariables>(
    ValidationPriceListProductsDocument,
    options,
  )
}
export function useValidationPriceListProductsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    ValidationPriceListProductsQuery,
    ValidationPriceListProductsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useLazyQuery<ValidationPriceListProductsQuery, ValidationPriceListProductsQueryVariables>(
    ValidationPriceListProductsDocument,
    options,
  )
}
export function useValidationPriceListProductsSuspenseQuery(
  baseOptions?: Apollo.SuspenseQueryHookOptions<
    ValidationPriceListProductsQuery,
    ValidationPriceListProductsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions }
  return Apollo.useSuspenseQuery<ValidationPriceListProductsQuery, ValidationPriceListProductsQueryVariables>(
    ValidationPriceListProductsDocument,
    options,
  )
}
export type ValidationPriceListProductsQueryHookResult = ReturnType<typeof useValidationPriceListProductsQuery>
export type ValidationPriceListProductsLazyQueryHookResult = ReturnType<typeof useValidationPriceListProductsLazyQuery>
export type ValidationPriceListProductsSuspenseQueryHookResult = ReturnType<
  typeof useValidationPriceListProductsSuspenseQuery
>
export type ValidationPriceListProductsQueryResult = Apollo.QueryResult<
  ValidationPriceListProductsQuery,
  ValidationPriceListProductsQueryVariables
>
