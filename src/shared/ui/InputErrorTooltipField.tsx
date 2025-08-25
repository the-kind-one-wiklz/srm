import {
  ControlledArea,
  type ControlledAreaPropsType,
  type FieldPropsType,
  Input,
  type InputNumberPropsType,
  type InputTextPropsType,
  useFieldFocus,
  useMemoizedValue,
} from '@ecom-web/react-backoffice-ui'
import classnames from 'classnames'
import { type ForwardRefExoticComponent, forwardRef } from 'react'
import { v4 as uuidv4 } from 'uuid'

import { ErrorTooltipField } from './ErrorTooltipField'

interface InputBasePropsType
  extends Pick<ControlledAreaPropsType, 'actions'>,
    Omit<FieldPropsType, 'children' | 'isFocused'> {
  fieldClassName?: string
}

type InputTextFieldPropsType = InputTextPropsType & InputBasePropsType

type InputNumberFieldPropsType = InputNumberPropsType & InputBasePropsType

type InputFieldPropsType = InputTextFieldPropsType | InputNumberFieldPropsType

// ForwardRefExoticComponent solves the problem with intersections of types which happens in the forwardRef type
export const InputErrorTooltipField: ForwardRefExoticComponent<InputFieldPropsType> = forwardRef<
  HTMLInputElement,
  InputFieldPropsType
>(
  (
    {
      id,
      label,
      error,
      isRequired: _isRequired,
      withTooltipError: _withTooltipError,
      fieldClassName,
      className,
      disabled,
      actions,
      onFocus,
      onBlur,
      ...restInputProps
    },
    ref,
  ) => {
    const defaultId = useMemoizedValue(uuidv4)
    const uid = id || defaultId
    const { isFocused, handleFocus, handleBlur } = useFieldFocus({ onFocus, onBlur })

    return (
      <ErrorTooltipField className={fieldClassName} error={error} isFocused={isFocused} label={label}>
        <ControlledArea actions={actions}>
          <Input
            className={classnames(className, { error: error?.hasError, disabled })}
            disabled={disabled}
            id={uid}
            onBlur={handleBlur}
            onFocus={handleFocus}
            {...restInputProps}
            ref={ref}
          />
        </ControlledArea>
      </ErrorTooltipField>
    )
  },
)

InputErrorTooltipField.displayName = 'InputErrorTooltipField'
