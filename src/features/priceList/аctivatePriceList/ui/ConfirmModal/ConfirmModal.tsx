import {
  Button,
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Text,
  toast,
  useModal,
} from '@ecom-web/react-backoffice-ui'
import { type GraphQLErrorsType, getGqlGatewayLevelError } from '@ecom-web/react-gql'
import { type FC, useCallback, useState } from 'react'

import { SrmErrorCode } from 'src/__generated__/globalTypes'
import { useMissingRegularPriceToast } from 'src/entities/PriceList'
import { getDateString } from 'src/shared/lib/getDateString'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { useSrmActivatePriceListMutation } from '../../api/activatePriceList'
import { I18N_ROOT_KEY } from '../../config/consts'
import { ErrorModal } from '../ErrorModal/ErrorModal'
import {
  type GeneratePriceListLinkType,
  PriceListIntersectionsModal,
} from '../PriceListIntersectionsModal/PriceListIntersectionsModal'

import styles from './ConfirmModal.scss'

interface ConfirmModalPropsType {
  id: string
  contractId: string
  name: string
  startDate: string
  isFutureDateActivation: boolean
  isTableSource?: boolean
  generatePriceListLink: GeneratePriceListLinkType
  onClose(): void
}

export const ConfirmModal: FC<ConfirmModalPropsType> = ({
  id,
  contractId,
  name,
  startDate,
  isFutureDateActivation,
  isTableSource,
  generatePriceListLink,
  onClose,
}) => {
  const { t, I18n } = useI18nProvider(I18N_ROOT_KEY)

  const [loading, setLoading] = useState<boolean>(false)
  const [activatePriceList] = useSrmActivatePriceListMutation()
  const openErrorModal = useModal(ErrorModal)
  const openIntersectionsModal = useModal(PriceListIntersectionsModal)
  const showMissingRegularPriceToast = useMissingRegularPriceToast()

  const handleActivatePriceListClick = useCallback(async () => {
    setLoading(true)

    try {
      const { data } = await activatePriceList({ variables: { id } })

      if (data?.srmActivatePriceList) {
        toast.success(isFutureDateActivation ? <I18n path="futureSuccessMessage" /> : <I18n path="successMessage" />)
      }
    } catch (e) {
      const gqlGatewayLevelError = getGqlGatewayLevelError(e as GraphQLErrorsType)
      const { code } = gqlGatewayLevelError?.extensions ?? {}

      switch (code) {
        case SrmErrorCode.MISSING_REGULAR_PRICE_FOR_PROMO_PRICE_LIST: {
          showMissingRegularPriceToast({
            text: t('noRegularPriceError'),
            priceListId: id,
            toastType: 'error',
            showPriceListLink: isTableSource,
          })

          break
        }
        case SrmErrorCode.ACTIVE_PRICE_LIST_WITH_SAME_START_DATE_ALREADY_EXISTS: {
          openIntersectionsModal({
            id,
            contractId,
            name,
            fetchPolicy: 'no-cache',
            generatePriceListLink,
          })

          break
        }

        case SrmErrorCode.ACTIVE_PRICE_LIST_WITH_EMPTY_GEOGRAPHY: {
          openErrorModal({
            text: (
              <Text>
                <I18n path="errorModal.geoIsEmpty" />
              </Text>
            ),
          })

          break
        }

        default:
          toast.error(<I18n path="errorMessage" />)
          throw e
      }
    }

    setLoading(false)
    onClose()
  }, [
    onClose,
    activatePriceList,
    id,
    isFutureDateActivation,
    I18n,
    openIntersectionsModal,
    contractId,
    name,
    generatePriceListLink,
    openErrorModal,
    isTableSource,
    showMissingRegularPriceToast,
    t,
  ])

  return (
    <Modal isVisible onClose={onClose}>
      <ModalHeader>
        <ModalTitle>
          {isFutureDateActivation ? <I18n path="confirmModal.futureTitle" /> : <I18n path="confirmModal.title" />}
        </ModalTitle>
      </ModalHeader>
      <ModalContent>
        <Text className={styles.TextBlock}>
          <I18n path="confirmModal.text" values={{ name, dateString: getDateString(startDate) }} />
        </Text>
      </ModalContent>
      <ModalFooter>
        <Button color="secondary" onClick={onClose}>
          <I18n path="confirmModal.cancelText" />
        </Button>
        <Button color="primary" loading={loading} onClick={handleActivatePriceListClick}>
          {isFutureDateActivation ? (
            <I18n path="confirmModal.futureConfirmText" />
          ) : (
            <I18n path="confirmModal.confirmText" />
          )}
        </Button>
      </ModalFooter>
    </Modal>
  )
}
