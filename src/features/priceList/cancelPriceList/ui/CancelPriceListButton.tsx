import { Button } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'
import { useCancelPriceList } from '../lib/useCancelPriceList'

interface CancelPriceListButtonPropsType {
  priceListId: string
}

export const CancelPriceListButton: FC<CancelPriceListButtonPropsType> = ({ priceListId }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const { cancelPriceList, isLoading } = useCancelPriceList({})

  const handleClick = useCallback(() => {
    cancelPriceList({ id: priceListId })
  }, [cancelPriceList, priceListId])

  return (
    <Button color="danger" loading={isLoading} size="medium" onClick={handleClick}>
      {t('button')}
    </Button>
  )
}
