import { type PoppingTriggerType, Tooltip } from '@ecom-web/react-backoffice-ui'
import classnames from 'classnames'
import type { FC, ReactNode } from 'react'

interface FieldErrorType {
  hasError: boolean
  message?: string
}

export interface ErrorTooltipFieldPropsType {
  children?: ReactNode
  label?: string
  error?: FieldErrorType
  className?: string
  isFocused: boolean
}

export const ErrorTooltipField: FC<ErrorTooltipFieldPropsType> = ({ label, error, isFocused, className, children }) => {
  const isErrorShown = Boolean(error?.message && isFocused)
  const trigger: PoppingTriggerType = isErrorShown ? 'alwaysShow' : 'alwaysHide'

  return (
    <label
      className={classnames(
        'field',
        {
          field_error: error?.hasError,
        },
        className,
      )}
    >
      {label && <div className="field__label">{label}</div>}
      <Tooltip content={error?.message} placement="top" trigger={trigger}>
        <div>{children}</div>
      </Tooltip>
    </label>
  )
}
