import type { FC } from 'react'
import { useFormContext } from 'react-hook-form'

import type { PriceListPositionFragment } from 'src/entities/PriceListPosition'
import { IdentifierCell } from 'src/shared/ui/IdentifierCell/IdentifierCell'

interface GuidCellPropsType {
  priceListPositionId: string
  productId: string
}

export const GuidCell: FC<GuidCellPropsType> = ({ priceListPositionId, productId }) => {
  const { watch } = useFormContext<PriceListPositionFragment>()
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  const activeId = watch('prices')?.[0]?.priceListPositionId

  return (
    <IdentifierCell
      backgroundColor={activeId === priceListPositionId ? 'grey_200' : 'grey_100'}
      id={productId}
      maxLength={7}
    />
  )
}
