import type { FileProcess, NonEmptyArray } from '@ecom-web/react-backoffice-ui'

import type {
  SrmDeliverySchemaCode,
  SrmErrorCode,
  SrmImportPriceListPositionInput,
  SrmPriceListType,
} from 'src/__generated__/globalTypes'

import type { CreatePriceListMutation } from '../api/createPriceList/__generated__/createPriceList'

export enum ImportPriceListSteps {
  UPLOAD = 'UPLOAD',
  ATTRIBUTES = 'ATTRIBUTES',
}

export interface FormType {
  currentStep: ImportPriceListSteps
  fileProcess: FileProcess
  priceListPositions: SrmImportPriceListPositionInput[]
  deliverySchemaCode: SrmDeliverySchemaCode
  startDate: string
  endDate?: string
  type: SrmPriceListType
}

export type ColumnKeysType = 'product_guid' | 'price'
export type ImportErrorType = 'missing-columns' | 'duplicated-columns' | 'void' | 'common' | 'errors'
export type ValidationErrorsType =
  | SrmErrorCode.PRODUCT_NOT_FOUND
  | SrmErrorCode.DUPLICATE_PRODUCT_GUID
  | 'PRICE_ROUNDING'
  | 'PRICE_EQUALS_ZERO'
  | 'ROUNDED_PRICE_EQUALS_ZERO'

type CreatePriceListMutationResultType = CreatePriceListMutation['srmCreateImportPriceList']
export type HandleImportType = (priceList?: CreatePriceListMutationResultType) => void

export type ImportPriceListApiErrorType =
  | {
      code: SrmErrorCode.PRODUCT_NOT_FOUND
      explain: { not_exists_products: Record<string, string>[] }
    }
  | {
      code: SrmErrorCode.DUPLICATE_PRODUCT_GUID
      explain: { not_uniq_products: Record<string, NonEmptyArray<string>>[] }
    }
