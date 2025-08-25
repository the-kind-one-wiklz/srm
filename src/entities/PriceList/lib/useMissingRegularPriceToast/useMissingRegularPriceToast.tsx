import { Text, toast } from '@ecom-web/react-backoffice-ui'
import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { ToastWithLink } from 'src/shared/ui/ToastWithLink'

import { ACTIVE_PRICE_LIST_PARAM_NAME } from '../../config/consts'

import styles from './useMissingRegularPriceToast.scss'

type UseMissingRegularPriceToastHookType = () => (params: {
  text: string
  priceListId: string
  toastType: 'error' | 'warning'
  manuallyClose?: boolean
  showPriceListLink?: boolean
}) => void

export const useMissingRegularPriceToast: UseMissingRegularPriceToastHookType = () => {
  const { t } = useI18nProvider('shared.lib.useMissingRegularPriceWarningToast')
  const [_, setUrlParams] = useSearchParams()

  const handleGoToPriceList = useCallback(
    (toastId: string, priceListId: string) => {
      toast.dismiss(toastId)

      setUrlParams((urlParams) => {
        urlParams.append(ACTIVE_PRICE_LIST_PARAM_NAME, priceListId)
        return urlParams
      })
    },
    [setUrlParams],
  )

  return useCallback(
    ({ text, priceListId, showPriceListLink, toastType, manuallyClose }) => {
      const toastId = toast[toastType](
        showPriceListLink ? (
          <ToastWithLink
            className={styles.Warning}
            linkText={t('goToPriceList')}
            mainText={<Text whiteSpace="pre-line">{text}</Text>}
            onLinkClick={() => handleGoToPriceList(toastId, priceListId)}
          />
        ) : (
          <Text whiteSpace="pre-line">{text}</Text>
        ),
        {
          manuallyClose,
        },
      )
    },
    [handleGoToPriceList, t],
  )
}
