import {
  INPUT_FORM_FIELD_DEFAULT_TRANSFORM,
  type InputFormFieldPropsType,
  type InputOnChangeHandlerType,
  useFormField,
} from '@ecom-web/react-backoffice-ui'
import { type ReactElement, useCallback, useMemo } from 'react'
import type { FieldValues } from 'react-hook-form'

import { InputErrorTooltipField } from './InputErrorTooltipField'

export function InputFormErrorTooltipField<TFieldValues extends FieldValues>({
  name,
  type,
  rules,
  shouldUnregister,
  defaultValue,
  transform,
  ...inputFieldProps
}: InputFormFieldPropsType<TFieldValues>): ReactElement<InputFormFieldPropsType<TFieldValues>> {
  const {
    field: { value, onChange, ...field },
    isRequired,
    error,
  } = useFormField<TFieldValues>({
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    name,
    rules,
    shouldUnregister,
    defaultValue,
  })

  const handleChange = useCallback<InputOnChangeHandlerType>(
    (inputValue) => {
      const outputValue = transform
        ? transform.output(inputValue)
        : INPUT_FORM_FIELD_DEFAULT_TRANSFORM.output({ value: inputValue, type })

      if (outputValue !== value) {
        onChange(outputValue)
      }
    },
    [onChange, type, value, transform],
  )

  const inputValue = useMemo<string>(
    () => (transform ? transform.input(value) : INPUT_FORM_FIELD_DEFAULT_TRANSFORM.input(value)),
    [value, transform],
  )

  return (
    <InputErrorTooltipField
      {...field}
      error={error}
      isRequired={isRequired}
      transform={transform}
      type={type}
      value={inputValue}
      onChange={handleChange}
      {...inputFieldProps}
    />
  )
}
