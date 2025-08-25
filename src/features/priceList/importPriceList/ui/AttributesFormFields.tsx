import {
  DatePickerInputFormField,
  type DatePickerInputPropsType,
  GappedFlex,
  ISO8601_DATE_FORMAT,
  type Nullable,
  RadioGroupFormField,
} from '@ecom-web/react-backoffice-ui'
import { type FC, useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { useUpdateEffect } from 'react-use'

import { SrmPriceListType } from 'src/__generated__/globalTypes'
import { getMinPriceListEndDate, usePriceListTypeOptions } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDeliverySchemaOptions } from 'src/shared/model/useDeliverySchemaOptions'

import { I18N_ROOT_KEY } from '../config/consts'
import type { FormType } from '../config/types'

const DATE_INPUT_FORMAT = 'dd.MM.yyyy'
const POPPER_MODIFIERS: DatePickerInputPropsType['popperModifiers'] = [
  {
    name: 'offset',
    options: {
      offset: [0, 28],
    },
  },
]

interface AttributesFormFieldsPropsType {
  contractEndDate: Nullable<string>
}

export const AttributesFormFields: FC<AttributesFormFieldsPropsType> = ({ contractEndDate }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.attributes`)
  const typeOptions = usePriceListTypeOptions()
  const { unregister, register, watch } = useFormContext<FormType>()
  const deliverySchemaOptions = useDeliverySchemaOptions()
  const deliverySchemaRadios = useMemo(() => [...deliverySchemaOptions].reverse(), [deliverySchemaOptions])

  const startDate = watch('startDate')
  const endDate = watch('endDate')
  const type = watch('type')

  const minEndDate = useMemo(() => getMinPriceListEndDate(startDate, ISO8601_DATE_FORMAT), [startDate])

  const deliverySchemaRules = useMemo(() => ({ required: t('emptyDeliverySchema') }), [t])

  const startDateRules = useMemo(
    () => ({
      required: t('emptyStartDate'),
      validate: (date: string) => {
        const isDateExceeded = Boolean(contractEndDate && new Date(date) > new Date(contractEndDate))

        if (isDateExceeded) {
          return t('startDateExceedsContractEndDate')
        }

        return true
      },
    }),
    [contractEndDate, t],
  )

  const endDateRules = useMemo(
    () => ({
      ...(type === SrmPriceListType.PROMO ? { required: t('emptyEndDate') } : {}),
      validate: (date: string) => {
        if (startDate && date && new Date(date) < new Date(startDate)) {
          return t('endDateInvalid')
        }

        return true
      },
    }),
    [startDate, t, type],
  )

  useUpdateEffect(() => {
    // баг с динамическим изменением rules
    if (!endDate) {
      unregister('endDate')
      register('endDate')
    }
  }, [type])

  return (
    <GappedFlex flexDirection="column">
      <RadioGroupFormField
        shouldUnregister
        defaultValue={SrmPriceListType.REGULAR}
        isRequiredSignVisible={false}
        label={t('type')}
        name="type"
        radios={typeOptions}
      />
      <RadioGroupFormField
        shouldUnregister
        isRequiredSignVisible={false}
        label={t('deliverySchema')}
        name="deliverySchemaCode"
        radios={deliverySchemaRadios}
        rules={deliverySchemaRules}
      />
      <GappedFlex>
        <DatePickerInputFormField
          isClearable
          shouldUnregister
          dateFormat={ISO8601_DATE_FORMAT}
          dateInputFormat={DATE_INPUT_FORMAT}
          id="startDate"
          isRequiredSignVisible={false}
          label={t('validFrom')}
          name="startDate"
          placeholderText={t('datePlaceholder')}
          popperModifiers={POPPER_MODIFIERS}
          rules={startDateRules}
        />
        <DatePickerInputFormField
          isClearable
          shouldUnregister
          dateFormat={ISO8601_DATE_FORMAT}
          dateInputFormat={DATE_INPUT_FORMAT}
          id="endDate"
          isRequiredSignVisible={false}
          label={t('validTo', { postfix: endDateRules.required ? '' : t('optionalPostfix') })}
          minDate={minEndDate}
          name="endDate"
          placeholderText={t('datePlaceholder')}
          popperModifiers={POPPER_MODIFIERS}
          rules={endDateRules}
        />
      </GappedFlex>
    </GappedFlex>
  )
}
