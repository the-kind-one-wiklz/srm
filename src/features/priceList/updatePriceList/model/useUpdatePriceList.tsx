import { isApolloError } from '@apollo/client'
import { toast, useModal } from '@ecom-web/react-backoffice-ui'
import { getGqlGatewayLevelError } from '@ecom-web/react-gql'
import { useCallback, useState } from 'react'

import { SrmErrorCode, type SrmPriceListStatus } from 'src/__generated__/globalTypes'
import { type PriceListFragment, useUpdatePriceListMutation } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'
import { type ErrorType, WarningModal } from '../ui/WarningModal'

type UpdatePriceListType = (
  data: PriceListFragment,
  isAllowStatusChange?: boolean,
) => Promise<{ success: boolean; error?: unknown }>

type UseUpdatePriceListType = () => {
  updatePriceList: UpdatePriceListType
  loading: boolean
}

type WaitWarningModalType = (errorType: ErrorType) => Promise<{ success: boolean }>

export const useUpdatePriceList: UseUpdatePriceListType = () => {
  const { I18n } = useI18nProvider(I18N_ROOT_KEY)
  const [updatePriceListMutation] = useUpdatePriceListMutation()
  const openWarningModal = useModal(WarningModal)
  const [loading, setLoading] = useState<boolean>(false)

  const waitWarningModal = useCallback<WaitWarningModalType>(
    async (errorType) => {
      return await new Promise((resolve) => {
        openWarningModal({
          errorType,
          onConfirm: () => {
            resolve({ success: true })
          },
          onCancel: () => {
            resolve({ success: false })
          },
        })
      })
    },
    [openWarningModal],
  )

  const updatePriceList: UpdatePriceListType = useCallback(
    async (data: PriceListFragment, isAllowStatusChange = false) => {
      try {
        await updatePriceListMutation({
          variables: {
            updatePriceListId: data.id,
            priceListParams: {
              isAllowStatusChange,
              endDate: data.endDate,
            },
          },
        })
        toast.success(<I18n path="editEndDateSuccess" />)

        return { success: true }
      } catch (e) {
        const gqlGatewayLevelError = e instanceof Error && isApolloError(e) ? getGqlGatewayLevelError(e) : undefined
        const { code, explain } = gqlGatewayLevelError?.extensions ?? {}

        switch (code) {
          case SrmErrorCode.PRICE_LIST_STATUS_CHANGE_NOT_ALLOWED: {
            const newStatus = (explain as { new_price_list_status: SrmPriceListStatus }).new_price_list_status

            // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
            const errorType = newStatus === 'inactive' ? 'nextDate' : 'prevDate'

            const { success: warningSuccess } = await waitWarningModal(errorType)

            if (warningSuccess) {
              return await updatePriceList(data, true)
            }

            return { success: false }
          }

          default:
            return { success: false, error: e }
        }
      }
    },
    [waitWarningModal, updatePriceListMutation, I18n],
  )

  const startUpdatePriceList = useCallback<UpdatePriceListType>(
    async (data, isAllowStatusChange) => {
      setLoading(true)

      const result = await updatePriceList(data, isAllowStatusChange)

      setLoading(false)

      return result
    },
    [updatePriceList],
  )

  return {
    updatePriceList: startUpdatePriceList,
    loading,
  }
}
