import { isApolloError } from '@apollo/client'
import {
  Button,
  DatePickerInputFormField,
  EllipsisTooltip,
  Form,
  type FormSubmitHandlerType,
  GappedFlex,
  ISO8601_DATE_FORMAT,
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '@ecom-web/react-backoffice-ui'
import { getGqlGatewayLevelError } from '@ecom-web/react-gql'
/* eslint-disable import-x/no-duplicates */
import isValid from 'date-fns/isValid'
import parse from 'date-fns/parse'
import { type FC, type FocusEvent, useCallback, useMemo, useRef } from 'react'

import { SrmErrorCode, SrmPriceListType } from 'src/__generated__/globalTypes'
import { type PriceListFragment, PriceListType, getMinPriceListEndDate } from 'src/entities/PriceList'
import { getDateCell } from 'src/shared/lib/getDateCell'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

import { I18N_ROOT_KEY } from '../../config/consts'
import { useUpdatePriceList } from '../../model/useUpdatePriceList'

import styles from './UpdatePriceListModal.scss'

const DATE_INPUT_FORMAT = 'dd.MM.yyyy'

interface UpdatePriceListModalPropsType {
  priceList: PriceListFragment
  onClose: () => void
}

export const UpdatePriceListModal: FC<UpdatePriceListModalPropsType> = ({ priceList, onClose }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UpdatePriceListModal`)
  const { updatePriceList, loading } = useUpdatePriceList()
  const blurredValue = useRef('')

  const minEndDate = getMinPriceListEndDate(priceList.startDate, ISO8601_DATE_FORMAT)

  const endDateRules = useMemo(
    () => (priceList.type === SrmPriceListType.PROMO ? { required: t('endDateRequired') } : undefined),
    [priceList.type, t],
  )

  const handleBlur = useCallback((event: FocusEvent<HTMLInputElement, Element>) => {
    blurredValue.current = event.target.value
  }, [])

  const handleFormSubmit: FormSubmitHandlerType<PriceListFragment> = useCallback(
    async (values, { setError }) => {
      const parsedRawEndDate = blurredValue.current ? parse(blurredValue.current, DATE_INPUT_FORMAT, new Date()) : null

      blurredValue.current = ''

      const isRawValueInvalid =
        parsedRawEndDate &&
        (!isValid(parsedRawEndDate) || parse(minEndDate, ISO8601_DATE_FORMAT, new Date()) > parsedRawEndDate)

      if (isRawValueInvalid) {
        return
      }

      const { success, error } = await updatePriceList(values)

      if (success) {
        return onClose()
      }

      const gqlGatewayLevelError =
        error instanceof Error && isApolloError(error) ? getGqlGatewayLevelError(error) : undefined
      const { code } = gqlGatewayLevelError?.extensions ?? {}

      switch (code) {
        case SrmErrorCode.PRODUCT_OVERLAPPING: {
          setError('endDate', {
            message: t('editEndDateSKUOverlapping'),
          })

          break
        }

        default:
          throw error
      }
    },
    [minEndDate, onClose, t, updatePriceList],
  )

  return (
    <Modal isVisible onClose={onClose}>
      <ModalHeader>
        <ModalTitle>{t('title')}</ModalTitle>
      </ModalHeader>
      <Form defaultValues={priceList} shouldFocusError={false} onSubmit={handleFormSubmit}>
        {({ handleSubmit }) => (
          <>
            <ModalContent className={styles.Content}>
              <GappedFlex gapSize="small">
                <div className="over_hide">
                  <EllipsisTooltip placement="top">{priceList.name}</EllipsisTooltip>
                </div>

                <PriceListType className={styles.PriceListType} color="gray-light" type={priceList.type} />
              </GappedFlex>
              <SubBlockItem title={t('startDate')}>{getDateCell(priceList.startDate)}</SubBlockItem>
              <SubBlockItem title={t('activationDate')}>{getDateCell(priceList.activationDate)}</SubBlockItem>
              <DatePickerInputFormField
                isClearable
                dateFormat={ISO8601_DATE_FORMAT}
                dateInputFormat={DATE_INPUT_FORMAT}
                id="endDate"
                label={t('endDate')}
                minDate={minEndDate}
                name="endDate"
                rules={endDateRules}
                onBlur={handleBlur}
              />
            </ModalContent>
            <ModalFooter>
              <Button color="secondary" onClick={onClose}>
                {t('cancel')}
              </Button>
              <Button loading={loading} onClick={handleSubmit()}>
                {t('submit')}
              </Button>
            </ModalFooter>
          </>
        )}
      </Form>
    </Modal>
  )
}
