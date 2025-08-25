import { PAGE_LIMIT, Text, toast, useModal } from '@ecom-web/react-backoffice-ui'
import { useCallback, useState } from 'react'

import {
  type SrmForgottenActivation,
  SrmPriceListStatus,
  SrmPriceListType,
  SrmWarningCode,
} from 'src/__generated__/globalTypes'
import { type PriceListFragment, checkIsPriceListGeoEmpty, useMissingRegularPriceToast } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { useGetPriceListIntersectionsLazyQuery } from '../api/getPriceListIntersections'
import { useValidateMissingRegularPriceLazyQuery } from '../api/validateMissingRegularPrice'
import { I18N_ROOT_KEY } from '../config/consts'
import { ConfirmModal } from '../ui/ConfirmModal/ConfirmModal'
import { ErrorModal } from '../ui/ErrorModal/ErrorModal'
import {
  type GeneratePriceListLinkType,
  PriceListIntersectionsModal,
} from '../ui/PriceListIntersectionsModal/PriceListIntersectionsModal'

interface ActivatePriceListPropsType {
  contractId: string
  priceList: PriceListFragment
  isTableSource?: boolean
  generatePriceListLink: GeneratePriceListLinkType
}

type ActivatePriceListType = (props: ActivatePriceListPropsType) => void
type UseActivatePriceListType = () => { activatePriceList: ActivatePriceListType; isLoading: boolean }

export const useActivatePriceList: UseActivatePriceListType = () => {
  const { t, I18n } = useI18nProvider(I18N_ROOT_KEY)
  const [isLoading, setIsLoading] = useState(false)
  const openConfirmModal = useModal(ConfirmModal)
  const openErrorModal = useModal(ErrorModal)
  const openIntersectionsModal = useModal(PriceListIntersectionsModal)

  const [getPriceListIntersections] = useGetPriceListIntersectionsLazyQuery()
  const [validatePromoRegularPrice] = useValidateMissingRegularPriceLazyQuery()
  const showMissingRegularPriceToast = useMissingRegularPriceToast()

  const startActivatePriceList = useCallback<ActivatePriceListType>(
    async ({
      contractId,
      priceList: { id, type, status, name, startDate, isFutureDateActivation, priceListsGeo, warnings },
      generatePriceListLink,
      isTableSource,
    }) => {
      setIsLoading(true)

      const geoIsEmpty = checkIsPriceListGeoEmpty(priceListsGeo)

      if (geoIsEmpty) {
        setIsLoading(false)

        return openErrorModal({
          text: (
            <Text>
              <I18n path="errorModal.geoIsEmpty" />
            </Text>
          ),
        })
      }

      const { data: priceListIntersectionsData, error } = await getPriceListIntersections({
        variables: {
          first: PAGE_LIMIT,
          priceListId: id,
        },
        fetchPolicy: 'network-only',
      })

      setIsLoading(false)

      if (error) {
        toast.error(<I18n path="errorMessage" />)
        return
      }

      if (priceListIntersectionsData?.srmPriceListIntersections.totalCount) {
        return openIntersectionsModal({
          id,
          contractId,
          name,
          generatePriceListLink,
        })
      }

      if (type === SrmPriceListType.PROMO && status === SrmPriceListStatus.INACTIVE) {
        const { data: validatePromoRegularPriceData } = await validatePromoRegularPrice({
          variables: { priceListId: id },
        })

        const hasInvalidRegularPrice = !validatePromoRegularPriceData?.srmValidateMissingRegularPrice.isValid

        if (hasInvalidRegularPrice) {
          showMissingRegularPriceToast({
            text: t('noRegularPriceError'),
            priceListId: id,
            toastType: 'error',
            showPriceListLink: isTableSource,
          })
          return
        }
      }

      let plStartDate = startDate
      const forgottenActivationWarning = warnings.find(({ code }) => code === SrmWarningCode.FORGOTTEN_ACTIVATION)

      if (forgottenActivationWarning) {
        plStartDate = (forgottenActivationWarning.data as SrmForgottenActivation).potentialActivationDate
      }

      openConfirmModal({
        id,
        contractId,
        name,
        isFutureDateActivation,
        startDate: plStartDate,
        generatePriceListLink,
        isTableSource,
      })
    },
    [
      t,
      I18n,
      getPriceListIntersections,
      openConfirmModal,
      openErrorModal,
      openIntersectionsModal,
      showMissingRegularPriceToast,
      validatePromoRegularPrice,
    ],
  )

  return {
    activatePriceList: startActivatePriceList,
    isLoading,
  }
}
