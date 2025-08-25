import { Button, DataTableConfirmCell, onNextTick } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as EditIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/edit_default.svg'
import { type FC, type MouseEventHandler, useCallback } from 'react'
import { useFormContext } from 'react-hook-form'
import { useMountedState } from 'react-use'

import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'

interface ControlCellPropsType {
  data: PriceListPositionFragment
}

export const ControlCell: FC<ControlCellPropsType> = ({ data }) => {
  const { reset, watch, setFocus } = useFormContext<PriceListPositionFragment>()

  const isMounted = useMountedState()
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  const activeId = watch('prices')?.[0]?.priceListPositionId

  const { priceListPositionId = '' } = data.prices[0] ?? {}

  const stopPropagation = useCallback<MouseEventHandler<HTMLDivElement>>((e) => {
    e.stopPropagation()
  }, [])

  const handleEditClick = useCallback(() => {
    reset(data)
    onNextTick(() => {
      if (isMounted()) {
        setFocus('prices')
      }
    })
  }, [data, setFocus, isMounted, reset])

  const resetForm = useCallback(() => {
    reset({})
  }, [reset])

  return (
    <div onClick={stopPropagation}>
      {priceListPositionId === activeId ? (
        <DataTableConfirmCell isForm onCancel={resetForm} />
      ) : (
        <Button color="ghost" iconComponent={<EditIcon />} size="small" onClick={handleEditClick} />
      )}
    </div>
  )
}
