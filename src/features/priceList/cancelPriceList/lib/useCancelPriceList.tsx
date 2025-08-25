import { ConfirmModal, Text, toast, useModal } from '@ecom-web/react-backoffice-ui'
import { useCallback, useState } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { useSrmCancelPriceListMutation } from '../api/__generated__/cancelPriceList'
import { I18N_ROOT_KEY } from '../config/consts'

type CancelPriceListType = (params: { id: string }) => void
type UseCancelPriceListType = (params: { cancelButtonContent?: string; onSuccess?: () => void }) => {
  cancelPriceList: CancelPriceListType
  isLoading: boolean
}
type HandleCancelClickType = (params: { id: string }) => Promise<void>

export const useCancelPriceList: UseCancelPriceListType = ({ cancelButtonContent, onSuccess }) => {
  const { I18n, t } = useI18nProvider(I18N_ROOT_KEY)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const openConfirmModal = useModal(ConfirmModal)
  const [cancelPriceListMutation] = useSrmCancelPriceListMutation()

  const handleCancelClick = useCallback<HandleCancelClickType>(
    async ({ id }) => {
      setIsLoading(true)

      try {
        const { data } = await cancelPriceListMutation({
          variables: { id },
        })

        if (data?.srmCancelPriceList) {
          toast.success(<I18n path="toastSuccess" />)
          onSuccess?.()
        } else {
          throw new Error('The srmCancelPriceListStatus value is missing')
        }
      } catch (e) {
        toast.error(<I18n path="toastError" />)
        throw e
      } finally {
        setIsLoading(false)
      }
    },
    [I18n, onSuccess, cancelPriceListMutation],
  )

  const cancelPriceList = useCallback<CancelPriceListType>(
    ({ id }) => {
      openConfirmModal({
        isVisible: true,
        title: <I18n path="modalTitle" />,
        text: (
          <Text>
            <I18n path="modalText" />
          </Text>
        ),
        cancelButtonContent: cancelButtonContent ?? t('modalNo'),
        confirmButtonContent: t('modalYes'),
        confirmButtonColor: 'danger',
        onConfirm: () => handleCancelClick({ id }),
      })
    },
    [openConfirmModal, I18n, cancelButtonContent, t, handleCancelClick],
  )

  return { cancelPriceList, isLoading }
}
