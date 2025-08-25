import type { ReactElement } from 'react'
import {
  type FieldPath,
  type FieldValues,
  type UseControllerProps,
  useController,
  useFormContext,
} from 'react-hook-form'

interface HiddenInputFormPropsType<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends Pick<UseControllerProps<TFieldValues, TName>, 'name'> {
  id?: string
}

export const HiddenInputForm = <TFieldValues extends FieldValues>({
  id,
  name,
}: HiddenInputFormPropsType<TFieldValues>): ReactElement => {
  const { control } = useFormContext<TFieldValues>()
  const { field } = useController({ control, name })

  return <input id={id} {...field} type="hidden" />
}
