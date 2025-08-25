import { type FormFieldType, useFormField } from '@ecom-web/react-backoffice-ui'
import type { FieldValues } from 'react-hook-form'

import { SrmDeliverySchemaCode } from 'src/__generated__/globalTypes'

import { GEO_FORM_FIELD_DEFAULT_VALUE } from '../config/consts'

import { GeoSelectCities } from './GeoSelectCities/GeoSelectCities'
import { GeoSelectDarkstores } from './GeoSelectDarkstores/GeoSelectDarkstores'

export interface GeoValueType {
  cities: string[]
  darkstores: string[]
  distributionCenters: string[]
}

interface GeoFormFieldPropsType {
  deliverySchemaCode: SrmDeliverySchemaCode
  isMpsh?: boolean
}

export function GeoFormField<TFieldValues extends FieldValues>({
  name,
  rules,
  shouldUnregister,
  defaultValue,
  deliverySchemaCode,
  isMpsh,
}: FormFieldType<TFieldValues, GeoFormFieldPropsType>): JSX.Element | null {
  const {
    field: { onChange },
    field,
  } = useFormField<TFieldValues>({
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    name,
    rules,
    shouldUnregister,
    defaultValue,
  })

  const value: GeoValueType = field.value || GEO_FORM_FIELD_DEFAULT_VALUE

  switch (deliverySchemaCode) {
    case SrmDeliverySchemaCode.DISTRIBUTION_CENTER:
      return <GeoSelectCities isMpsh={isMpsh} value={value} onChange={onChange} />
    case SrmDeliverySchemaCode.DARKSTORE:
      return <GeoSelectDarkstores value={value} onChange={onChange} />
    default:
      return null
  }
}
