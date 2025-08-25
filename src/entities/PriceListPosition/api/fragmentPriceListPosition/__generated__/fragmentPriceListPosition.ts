/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { UserFragmentDoc, SystemUserFragmentDoc } from '../../../../../shared/api/getUsers/__generated__/getUsers'
export type PriceListPositionFragment = {
  __typename?: 'SrmPriceListPosition'
  prices: Array<{
    __typename?: 'SrmPriceListPositionPrice'
    priceListPositionId: string
    price: number
    deletedAt?: string | null
    deletedBy?:
      | { __typename?: 'SrmSystemUser'; id: string; name: string }
      | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
      | null
    priceHistory: Array<{
      __typename?: 'SrmPriceHistoryPosition'
      createdAt: string
      typeCode: Types.SrmPriceChangeActionCode
      value: number
      createdBy?:
        | { __typename?: 'SrmSystemUser'; id: string; name: string }
        | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
        | null
    }>
    warnings: Array<{
      __typename?: 'SrmWarning'
      code: Types.SrmWarningCode
      data?:
        | { __typename?: 'SrmForgottenActivation' }
        | {
            __typename?: 'SrmMissingRegularPriceData'
            deliverySchemaCode: Types.SrmDeliverySchemaCode
            cities: Array<{
              __typename?: 'SrmMissingRegularPriceCity'
              id: string
              name: string
              warehousesCount?: number | null
            }>
          }
        | null
    }>
  }>
  product: {
    __typename?: 'SrmProduct'
    id: string
    name: string
    manufacturer?: { __typename?: 'SrmManufacturer'; name: string } | null
  }
}

export const PriceListPositionFragmentDoc = gql`
  fragment priceListPosition on SrmPriceListPosition {
    prices {
      priceListPositionId
      price
      deletedAt
      deletedBy {
        ...user
        ...systemUser
      }
      priceHistory {
        createdAt
        createdBy {
          ...user
          ...systemUser
        }
        typeCode
        value
      }
      warnings {
        code
        data {
          ... on SrmMissingRegularPriceData {
            cities {
              id
              name
              warehousesCount
            }
            deliverySchemaCode
          }
        }
      }
    }
    product {
      id
      name
      manufacturer {
        name
      }
    }
  }
  ${UserFragmentDoc}
  ${SystemUserFragmentDoc}
`
