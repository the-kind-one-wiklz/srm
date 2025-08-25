import { Button, ConfirmModal, Text, toast, useModal } from '@ecom-web/react-backoffice-ui'
import { type GraphQLErrorsType, getGqlGatewayLevelError } from '@ecom-web/react-gql'
import { type FC, useCallback } from 'react'

import { SrmErrorCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { useDeletePriceListPositionMutation } from '../api/deletePriceListPosition/__generated__/deletePriceListPosition'

export type HandleRemoveSuccessType = (params: { isPlStatusChanged: boolean }) => void

interface RemovePriceListPositionsButtonPropsType {
  priceListPositionIds: string[]
  onRemoveSuccess: HandleRemoveSuccessType
}

export const RemovePriceListPositionsButton: FC<RemovePriceListPositionsButtonPropsType> = ({
  priceListPositionIds,
  onRemoveSuccess,
}) => {
  const { I18n, t } = useI18nProvider('features.priceListPosition.removePriceListPositions')
  const openConfirmModal = useModal(ConfirmModal)
  const idsCount = priceListPositionIds.length

  const [deletePriceListPositions, { loading }] = useDeletePriceListPositionMutation()

  const handleConfirm = useCallback(
    async (isAllowStatusChange = false) => {
      try {
        const { data } = await deletePriceListPositions({
          variables: {
            ids: priceListPositionIds,
            isAllowStatusChange,
          },
        })

        if (data?.srmDeletePriceListPosition) {
          toast.success(<I18n path="removeSuccess" values={{ count: idsCount }} />)
          onRemoveSuccess({ isPlStatusChanged: isAllowStatusChange })
        } else {
          throw new Error('The srmDeletePriceListPosition value is missing')
        }
      } catch (e) {
        const gqlGatewayLevelError = getGqlGatewayLevelError(e as GraphQLErrorsType)
        const error = gqlGatewayLevelError?.extensions

        if (error?.code === SrmErrorCode.PRICE_LIST_STATUS_CHANGE_NOT_ALLOWED) {
          openConfirmModal({
            isVisible: true,
            title: t('confirmChangeStatus.title'),
            text: t('confirmChangeStatus.text'),
            cancelButtonContent: t('confirmChangeStatus.cancelButton'),
            confirmButtonContent: t('confirmChangeStatus.confirmButton'),
            confirmButtonColor: 'danger',
            onConfirm: () => {
              void handleConfirm(true)
            },
          })
        } else {
          toast.error(<I18n path="removeError" />)
          throw e
        }
      }
    },
    [priceListPositionIds, idsCount, I18n, deletePriceListPositions, onRemoveSuccess, openConfirmModal, t],
  )

  const handleClick = useCallback(() => {
    openConfirmModal({
      isVisible: true,
      title: <I18n path="confirmModal.title" values={{ count: idsCount }} />,
      text: <Text>{idsCount > 1 ? <I18n path="confirmModal.textMultiple" /> : <I18n path="confirmModal.text" />}</Text>,
      cancelButtonContent: <I18n path="confirmModal.cancelButton" />,
      confirmButtonContent: <I18n path="confirmModal.confirmButton" />,
      confirmButtonColor: 'danger',
      onConfirm: handleConfirm,
    })
  }, [openConfirmModal, handleConfirm, idsCount, I18n])

  return (
    <Button loading={loading} onClick={handleClick}>
      <I18n path={idsCount > 1 ? 'removeMultiple' : 'remove'} />
    </Button>
  )
}
