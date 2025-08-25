import { type ReactElement, useMemo } from 'react'

import { SrmDeliverySchemaCode } from 'src/__generated__/globalTypes'

import { DeliverySchemaCodeText } from '../ui/DeliverySchemaCodeText'

type UseDeliverySchemaOptionsType = () => { value: SrmDeliverySchemaCode; label: ReactElement }[]

export const useDeliverySchemaOptions: UseDeliverySchemaOptionsType = () => {
  return useMemo(
    () =>
      Object.values(SrmDeliverySchemaCode)
        .filter((code) => code !== SrmDeliverySchemaCode.PROMO_IMPORT)
        .map((code) => ({
          value: code,
          label: <DeliverySchemaCodeText isShort code={code} />,
        })),
    [],
  )
}
