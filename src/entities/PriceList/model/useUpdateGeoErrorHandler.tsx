import { type Nullable, isDefined, toast, useModal } from '@ecom-web/react-backoffice-ui'
import { useCallback } from 'react'

import { SrmErrorCode, type SrmPriceListStatus } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

import type { UpdatePriceListGeoErrorType } from '../config/types'
import { GeoIntersectsModal } from '../ui/GeoIntersectsModal/GeoIntersectsModal'

import { useEmptyGeoErrorModal } from './useEmptyGeoErrorModal'

type UseUpdateGeoErrorHandlerReturnType = (
  error: UpdatePriceListGeoErrorType | undefined,
  status: Nullable<SrmPriceListStatus>,
) => void

type UseUpdateGeoErrorHandlerType = () => UseUpdateGeoErrorHandlerReturnType

export const useUpdateGeoErrorHandler: UseUpdateGeoErrorHandlerType = () => {
  const { I18n } = useI18nProvider('entities.PriceList.useUpdateGeoErrorHandler')
  const openIntersectsModal = useModal(GeoIntersectsModal)
  const openEmptyGeoErrorModal = useEmptyGeoErrorModal()

  return useCallback(
    (error, status) => {
      if (error?.code === SrmErrorCode.PRICE_LISTS_WITHOUT_GEO) {
        openEmptyGeoErrorModal(status)
      } else if (error?.code === SrmErrorCode.PRICE_LISTS_GEO_INTERSECTS_BETWEEN_THEMSELVES) {
        openIntersectsModal({
          priceListsNames: error.explain.price_lists_names,
          citiesIds: error.explain.conflicted_cities_ids,
          darkstoresIds: error.explain.conflicted_darkstores_ids,
        })
      } else if (error?.code === SrmErrorCode.PRICE_LISTS_GEO_INTERSECTS_WITH_EXISTING_GEO) {
        openIntersectsModal({
          priceListsNames: [error.explain.price_list_name, error.explain.existing_price_list_name].filter(isDefined),
          citiesIds: error.explain.conflicted_cities_ids,
          darkstoresIds: error.explain.conflicted_darkstores_ids,
        })
      } else {
        toast.error(<I18n path="error" />)
      }
    },
    [I18n, openEmptyGeoErrorModal, openIntersectsModal],
  )
}
