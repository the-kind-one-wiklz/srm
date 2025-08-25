import {
  Button,
  GappedFlex,
  Modal,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Note,
  Text,
  Tooltip,
  UiForm,
  useConfirmModal,
} from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'
import { FormProvider, type SubmitHandler, useForm } from 'react-hook-form'

import { SrmPriceListSource, SrmPriceListStatus, type SrmPriceListsGeoInput } from 'src/__generated__/globalTypes'
import {
  GEO_FORM_FIELD_DEFAULT_VALUE,
  GeoCounter,
  GeoFormField,
  type GeoValueType,
  type PriceListFragment,
  transformDistributionCenterCityId,
  transformGeoFormField,
  useEmptyGeoErrorModal,
} from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'

import { I18N_ROOT_KEY } from '../../config/consts'
import { isEqualGeoValues } from '../../model/isEqualGeoValues'
import { transformCopyPasteData } from '../../model/transformCopyPasteData'
import { useUpdatePriceListGeo } from '../../model/useUpdatePriceListGeo'
import { CopyPasteGeoBlock } from '../CopyPasteGeoBlock/CopyPasteGeoBlock'
import { InfoBlock } from '../InfoBlock/InfoBlock'
import { PriceListGeoModalContent } from '../PriceListGeoModalContent/PriceListGeoModalContent'

import styles from './PriceListGeoModal.scss'

export interface FormDataType {
  geoInput: GeoValueType
}

export interface PriceListGeoModalPropsType {
  contractId: string
  priceList: PriceListFragment
  isImport?: boolean
  onClose(): void
  onSuccess(): void
}

export const PriceListGeoModal: FC<PriceListGeoModalPropsType> = ({
  priceList,
  contractId,
  isImport,
  onClose,
  onSuccess,
}) => {
  const { I18n, t } = useI18nProvider(`${I18N_ROOT_KEY}.PriceListGeoModal`)

  const openEmptyGeoErrorModal = useEmptyGeoErrorModal()
  const openConfirmExitModal = useConfirmModal()
  const openConfirmEmptyGeoModal = useConfirmModal()
  const { updatePriceListGeo, isLoading } = useUpdatePriceListGeo()
  const {
    directDcGroupedByCityMap,
    transitDcGroupedByCityMap,
    isLoading: isDistributionCentersLoading,
  } = useDistributionCentersMap()

  const { id, name, type, priceListsGeo, source, startDate, status, endDate } = priceList

  const deliverySchemaCode = priceListsGeo.deliverySchemaCode
  const isMpsh = source === SrmPriceListSource.MPSH

  const defaultGeoInput = transformGeoFormField.input(priceListsGeo)

  const formMethods = useForm<FormDataType>({
    defaultValues: { geoInput: defaultGeoInput },
  })

  const {
    handleSubmit,
    watch,
    setValue,
    formState: { isDirty },
  } = formMethods
  const formData = watch()
  const geoInput = watch('geoInput')

  const handleModalClose = useCallback(() => {
    if (!isDirty) {
      onClose()

      return
    }

    openConfirmExitModal({
      title: t('confirmClose.title'),
      text: <Text>{t('confirmClose.text')}</Text>,
      cancelButtonContent: t('confirmClose.cancelButton'),
      confirmButtonContent: t('confirmClose.confirmButton'),
      onConfirm: onClose,
    })
  }, [isDirty, onClose, openConfirmExitModal, t])

  const handlePasteFormData = useCallback(
    (geoInput: GeoValueType) => {
      setValue('geoInput', geoInput, { shouldDirty: true })
    },
    [setValue],
  )

  const handleResetClick = useCallback(() => {
    const resetValues = isMpsh
      ? {
          ...defaultGeoInput,
          distributionCenters: defaultGeoInput.distributionCenters.filter(
            (id) => !transformDistributionCenterCityId.output(id).transitByDcCityId,
          ),
        }
      : GEO_FORM_FIELD_DEFAULT_VALUE
    setValue('geoInput', resetValues, { shouldDirty: true })
  }, [defaultGeoInput, isMpsh, setValue])

  const confirmChanges = useCallback(
    async (geoInput: SrmPriceListsGeoInput) => {
      const { success } = await updatePriceListGeo({
        priceListId: id,
        geoInput,
        status,
      })

      if (success) {
        onSuccess()
        onClose()
      }
    },
    [id, status, onSuccess, onClose, updatePriceListGeo],
  )

  const isGeoEmpty =
    geoInput.cities.length === 0 && geoInput.darkstores.length === 0 && geoInput.distributionCenters.length === 0
  const isResetVisible = isMpsh
    ? geoInput.distributionCenters.some((id) => transformDistributionCenterCityId.output(id).transitByDcCityId)
    : !isGeoEmpty

  const startConfirmChanges = useCallback<SubmitHandler<FormDataType>>(
    (values) => {
      if (!directDcGroupedByCityMap || !transitDcGroupedByCityMap) {
        return
      }

      const geoInput = transformGeoFormField.output(
        values.geoInput,
        directDcGroupedByCityMap,
        transitDcGroupedByCityMap,
      )

      if (!isGeoEmpty) {
        void confirmChanges(geoInput)

        return
      }

      if (priceList.status === SrmPriceListStatus.PLANNED || priceList.status === SrmPriceListStatus.ACTIVE) {
        void openEmptyGeoErrorModal(priceList.status)

        return
      }

      openConfirmEmptyGeoModal({
        title: t('confirmEmpty.title'),
        text: <Text>{t('confirmEmpty.text')}</Text>,
        cancelButtonContent: t('confirmEmpty.cancelButton'),
        confirmButtonContent: t('confirmEmpty.confirmButton'),
        onConfirm: () => {
          void confirmChanges(geoInput)
        },
      })
    },
    [
      confirmChanges,
      directDcGroupedByCityMap,
      isGeoEmpty,
      openConfirmEmptyGeoModal,
      t,
      transitDcGroupedByCityMap,
      priceList.status,
      openEmptyGeoErrorModal,
    ],
  )

  const leftContent = (
    <GappedFlex flexDirection="column">
      <InfoBlock
        deliverySchemaCode={deliverySchemaCode}
        endDate={endDate}
        name={name}
        source={source}
        startDate={startDate}
        type={type}
      />
      {isMpsh && (
        <Note>
          <Text size="p2" whiteSpace="pre-line">
            {t('mpshGeoNote')}
          </Text>
        </Note>
      )}
    </GappedFlex>
  )

  const rightContent = (
    <GappedFlex className="height_100" flexDirection="column">
      <GappedFlex flexDirection="column" gapSize="small">
        <Text isBold>{t('subheader')}</Text>
        <Text color="gray" size="p2">
          {t(`description.${deliverySchemaCode}`)}
        </Text>
      </GappedFlex>
      <GeoFormField deliverySchemaCode={deliverySchemaCode} isMpsh={isMpsh} name="geoInput" />
    </GappedFlex>
  )

  const counterBar = !isGeoEmpty && (
    <>
      <GeoCounter deliverySchemaCode={deliverySchemaCode} entities={geoInput} />
      {isResetVisible && (
        <Button color="ghost" size="small" onClick={handleResetClick}>
          <I18n path="reset" />
        </Button>
      )}
    </>
  )

  const shouldDisableSaveButton = useMemo<boolean>(
    () => isDistributionCentersLoading || (!isImport && isEqualGeoValues(defaultGeoInput, geoInput)),
    [isDistributionCentersLoading, isImport, geoInput, defaultGeoInput],
  )

  return (
    <Modal isVisible className={styles.PriceListGeoModal} onClose={handleModalClose}>
      <ModalHeader>
        <GappedFlex alignItems="center" justifyContent="space-between">
          <ModalTitle>{t('title')}</ModalTitle>
          <CopyPasteGeoBlock
            contractId={contractId}
            deliverySchemaCode={deliverySchemaCode}
            isPasteDisabled={isMpsh}
            pasteTooltip={isMpsh ? t('pasteDisabledForMpshGeo') : undefined}
            settingsToCopy={transformCopyPasteData.input(formData)}
            onPaste={handlePasteFormData}
          />
        </GappedFlex>
      </ModalHeader>
      <FormProvider {...formMethods}>
        <UiForm onSubmit={handleSubmit(startConfirmChanges)}>
          <PriceListGeoModalContent counterBar={counterBar} leftContent={leftContent} rightContent={rightContent} />

          <ModalFooter hasBorder className={styles.Footer}>
            <Button color="secondary" onClick={handleModalClose}>
              <I18n path="cancel" />
            </Button>
            <Tooltip
              content={<I18n path="saveDisabledTooltip" />}
              placement="top-end"
              trigger={!shouldDisableSaveButton || isDistributionCentersLoading ? 'alwaysHide' : 'hover'}
            >
              <Button disabled={shouldDisableSaveButton} loading={isLoading} type="submit">
                <I18n path={isImport ? 'saveImport' : 'save'} />
              </Button>
            </Tooltip>
          </ModalFooter>
        </UiForm>
      </FormProvider>
    </Modal>
  )
}
