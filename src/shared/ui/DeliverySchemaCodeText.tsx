import type { FC } from 'react'

import type { SrmDeliverySchemaCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

interface DeliverySchemaCodeTextPropsType {
  isShort?: boolean
  code: SrmDeliverySchemaCode
}

export const DeliverySchemaCodeText: FC<DeliverySchemaCodeTextPropsType> = ({ code, isShort }) => {
  const { I18n } = useI18nProvider('shared.ui.DeliverySchemaCodeText')

  const basePath = isShort ? 'short' : 'long'

  return <I18n path={`${basePath}.${code}`} />
}
