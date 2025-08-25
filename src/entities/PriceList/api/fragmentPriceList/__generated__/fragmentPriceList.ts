/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
import { UserFragmentDoc, SystemUserFragmentDoc } from '../../../../../shared/api/getUsers/__generated__/getUsers'
import { DistributionCenterFragmentDoc } from '../../../../../shared/api/getDistributionCenters/__generated__/getDistributionCenters'
export type PriceListFragment = {
  __typename?: 'SrmPriceList'
  id: string
  name: string
  type: Types.SrmPriceListType
  createdAt: string
  docCreatedAt?: string | null
  startDate: string
  endDate?: string | null
  activationDate?: string | null
  isFutureDateActivation: boolean
  hasGeoChanges: boolean
  status?: Types.SrmPriceListStatus | null
  source: Types.SrmPriceListSource
  createdBy?:
    | { __typename?: 'SrmSystemUser'; id: string; name: string }
    | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
    | null
  productCategories?: Array<{ __typename?: 'SrmProductCategory'; name: string }> | null
  priceListsGeo: {
    __typename?: 'SrmPriceListsGeo'
    deliverySchemaCode: Types.SrmDeliverySchemaCode
    cities: Array<{ __typename?: 'SrmCity'; id: string }>
    darkstores: Array<{ __typename?: 'SrmDarkstore'; id: string }>
    distributionCenters: Array<{
      __typename?: 'SrmPriceListsGeoDc'
      dc: {
        __typename?: 'SrmDistributionCenter'
        id: string
        distributorCode: Types.SrmDistributorCode
        supportsTransit: boolean
        dcCity: { __typename?: 'SrmCity'; id: string }
        targetCities?: Array<{ __typename?: 'SrmCity'; id: string }> | null
      }
      transitByDc?: { __typename?: 'SrmTransitDc'; id: string; dcCity: { __typename?: 'SrmCity'; id: string } } | null
    }>
  }
  warnings: Array<{
    __typename?: 'SrmWarning'
    code: Types.SrmWarningCode
    data?:
      | { __typename?: 'SrmForgottenActivation'; potentialActivationDate: string }
      | { __typename?: 'SrmMissingRegularPriceData' }
      | null
  }>
  statusHistory: Array<{
    __typename?: 'SrmPriceListStatusHistoryRecord'
    status: Types.SrmPriceListStatus
    reason?: Types.SrmPriceListStatusChangeReason | null
    createdAt: string
    createdBy?:
      | { __typename?: 'SrmSystemUser'; id: string; name: string }
      | { __typename?: 'SrmUser'; id: string; firstName: string; lastName: string }
      | null
  }>
}

export const PriceListFragmentDoc = gql`
  fragment priceList on SrmPriceList {
    id
    name
    type
    createdAt
    createdBy {
      ...user
      ...systemUser
    }
    docCreatedAt
    startDate
    endDate
    activationDate
    isFutureDateActivation
    hasGeoChanges
    status
    source
    productCategories {
      name
    }
    priceListsGeo {
      deliverySchemaCode
      cities {
        id
      }
      darkstores {
        id
      }
      distributionCenters {
        dc {
          ...distributionCenter
        }
        transitByDc {
          id
          dcCity {
            id
          }
        }
      }
    }
    warnings {
      code
      data {
        ... on SrmForgottenActivation {
          potentialActivationDate
        }
      }
    }
    statusHistory {
      status
      reason
      createdAt
      createdBy {
        ...user
        ...systemUser
      }
    }
  }
  ${UserFragmentDoc}
  ${SystemUserFragmentDoc}
  ${DistributionCenterFragmentDoc}
`
