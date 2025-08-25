import { ControlledArea } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as DeleteIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/delete_default.svg'
import { type FC, useCallback, useMemo } from 'react'

import { CONTACTS_ARRAY_FIELD_NAME } from '../config/consts'

import { ContactFormFields } from './ContactFormFields'

export type ContactFormFieldOnRemoveHandlerType = (index: number) => void

export interface ContactFormFieldPropsType {
  index: number
  disabled?: boolean
  onRemove: ContactFormFieldOnRemoveHandlerType
}

export const ContactFormField: FC<ContactFormFieldPropsType> = ({ index, onRemove, disabled }) => {
  const handleRemove = useCallback(() => {
    onRemove(index)
  }, [index, onRemove])

  const actions = useMemo(() => {
    if (disabled) {
      return []
    }

    return [
      {
        iconComponent: <DeleteIcon />,
        onClick: handleRemove,
      },
    ]
  }, [handleRemove, disabled])

  return (
    <ControlledArea actions={actions}>
      <ContactFormFields index={index + 1} namePrefix={`${CONTACTS_ARRAY_FIELD_NAME}.${index}.`} />
    </ControlledArea>
  )
}
