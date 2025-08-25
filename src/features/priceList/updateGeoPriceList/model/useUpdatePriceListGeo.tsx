import type { Nullable } from '@ecom-web/react-backoffice-ui'
import { type GraphQLErrorsType, getGqlGatewayLevelError } from '@ecom-web/react-gql'
import { useCallback } from 'react'

import {
  SrmPriceListStatus,
  SrmPriceListType,
  type SrmUpdatePriceListGeoInput,
  SrmWarningCode,
} from 'src/__generated__/globalTypes'
import {
  type UpdatePriceListGeoErrorType,
  useMissingRegularPriceToast,
  useUpdateGeoErrorHandler,
} from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { useUpdatePriceListGeoMutation } from '../api/__generated__/updatePriceListGeo'
import { I18N_ROOT_KEY } from '../config/consts'

export type UpdatePriceListGeoInputType = SrmUpdatePriceListGeoInput & {
  status: Nullable<SrmPriceListStatus>
}

type UpdatePriceListGeoType = (priceList: UpdatePriceListGeoInputType) => Promise<{ success: boolean }>

type UseUpdatePriceListGeoType = () => {
  updatePriceListGeo: UpdatePriceListGeoType
  isLoading: boolean
}

export const useUpdatePriceListGeo: UseUpdatePriceListGeoType = () => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const [updatePriceListGeoMutation, { loading }] = useUpdatePriceListGeoMutation()
  const onError = useUpdateGeoErrorHandler()
  const showMissingRegularPriceToast = useMissingRegularPriceToast()

  const updatePriceListGeo = useCallback<UpdatePriceListGeoType>(
    async (priceList) => {
      try {
        const { data, errors } = await updatePriceListGeoMutation({
          variables: {
            priceListGeoParams: {
              geoInput: priceList.geoInput,
              priceListId: priceList.priceListId,
            },
          },
        })

        if (errors) {
          return { success: false }
        }

        if (data?.srmUpdatePriceListGeo) {
          const { type, id, status, warnings, name } = data.srmUpdatePriceListGeo

          if (
            type === SrmPriceListType.PROMO &&
            status === SrmPriceListStatus.INACTIVE &&
            warnings.some(({ code }) => code === SrmWarningCode.MISSING_REGULAR_PRICE)
          ) {
            showMissingRegularPriceToast({
              priceListId: id,
              toastType: 'warning',
              showPriceListLink: true,
              manuallyClose: true,
              text: t('missingRegularPriceWarning', { priceListName: name }),
            })
          }
        }
      } catch (e) {
        const gqlGatewayLevelError = getGqlGatewayLevelError(e as GraphQLErrorsType)
        const error = gqlGatewayLevelError?.extensions as UpdatePriceListGeoErrorType | undefined

        onError(error, priceList.status)

        return { success: false }
      }

      return { success: true }
    },
    [updatePriceListGeoMutation, onError, showMissingRegularPriceToast, t],
  )

  return {
    updatePriceListGeo,
    isLoading: loading,
  }
}
