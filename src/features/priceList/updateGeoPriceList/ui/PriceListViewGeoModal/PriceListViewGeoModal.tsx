import {
  Button,
  type ButtonPropsType,
  EmptyState,
  GappedFlex,
  Modal,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Note,
  Text,
  useModal,
} from '@ecom-web/react-backoffice-ui'
import { ReactComponent as EditIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/edit_default.svg'
import { type FC, useCallback, useMemo, useState } from 'react'

import {
  SrmDeliverySchemaCode,
  SrmOperationCode,
  SrmPriceListSource,
  SrmPriceListStatus,
  SrmUserRoleCode,
} from 'src/__generated__/globalTypes'
import {
  GeoCounter,
  GeoSelectCities,
  GeoSelectDarkstores,
  type PriceListFragment,
  transformGeoFormField,
} from 'src/entities/PriceList'
import {
  ExportGeoChangesButton,
  type ExportPriceListGeoChangesSuccessHandlerType,
} from 'src/features/priceList/exportPriceListGeoChanges'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'
import { type DistributionCenterType, useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'

import { I18N_ROOT_KEY } from '../../config/consts'
import { getIsMpshPriceListGeoEditable } from '../../model/getIsMpshPriceListGeoEditable'
import { transformCopyPasteData } from '../../model/transformCopyPasteData'
import { validateDcCoverage } from '../../model/validateDcCoverage/validateDcCoverage'
import { validateIsMmCoverageIncomplete } from '../../model/validateIsMmCoverageIncomplete'
import { AvailableTransitsNote } from '../AvailableTransitsNote'
import { CopyPasteGeoBlock } from '../CopyPasteGeoBlock/CopyPasteGeoBlock'
import { InfoBlock } from '../InfoBlock/InfoBlock'
import { PriceListGeoModal } from '../PriceListGeoModal/PriceListGeoModal'
import { PriceListGeoModalContent } from '../PriceListGeoModalContent/PriceListGeoModalContent'

import styles from './PriceListViewGeoModal.scss'

interface PriceListViewGeoModalPropsType {
  contractId: string
  priceList: PriceListFragment
  onClose(): void
  onExportGeoChangesSuccess: ExportPriceListGeoChangesSuccessHandlerType
  onEditSuccess(): void
  onExportGeoChangesError(params?: { onRetry?(): Promise<void> }): void
}

export const PriceListViewGeoModal: FC<PriceListViewGeoModalPropsType> = ({
  contractId,
  priceList,
  onClose,
  onEditSuccess,
  onExportGeoChangesSuccess,
  onExportGeoChangesError,
}) => {
  const { I18n, t } = useI18nProvider(`${I18N_ROOT_KEY}.PriceListViewGeoModal`)
  const openPriceListGeoModal = useModal(PriceListGeoModal)
  const hasPriceListManagementPermission = usePermission({ operation: SrmOperationCode.PRICE_LIST_MANAGEMENT })
  const isLimitedViewerRole = usePermission({ role: SrmUserRoleCode.LIMITED_VIEWER })
  const [isLoading, setIsLoading] = useState(false)
  const {
    distributionCentersMap,
    directDcGroupedByCityMap,
    isLoading: isDistributionCentersLoading,
  } = useDistributionCentersMap()
  const { cityMap, isLoading: isCitiesMapLoading } = useDarkstoreCitiesMap()

  const loading = isLoading || isDistributionCentersLoading || isCitiesMapLoading

  const { endDate, hasGeoChanges, name, status, startDate, priceListsGeo, source, type } = priceList
  const deliverySchemaCode = priceListsGeo.deliverySchemaCode
  const isMpsh = source === SrmPriceListSource.MPSH

  const partiallyCoveredDc = useMemo(() => {
    if (!distributionCentersMap || isDistributionCentersLoading) {
      return []
    }

    return validateDcCoverage(priceListsGeo.distributionCenters, distributionCentersMap)
  }, [distributionCentersMap, isDistributionCentersLoading, priceListsGeo.distributionCenters])
  const isDcFullCovered = !partiallyCoveredDc.length

  const isMmCoverageIncomplete = useMemo(() => {
    if (isDcFullCovered || !directDcGroupedByCityMap || !priceListsGeo.distributionCenters.length || isMpsh) {
      return false
    }

    return validateIsMmCoverageIncomplete(
      partiallyCoveredDc,
      priceListsGeo.distributionCenters,
      directDcGroupedByCityMap,
    )
  }, [directDcGroupedByCityMap, isDcFullCovered, isMpsh, partiallyCoveredDc, priceListsGeo.distributionCenters])

  const isMpshPriceListGeoEditable = useMemo(
    () => (isMpsh ? getIsMpshPriceListGeoEditable(priceListsGeo) : false),
    [isMpsh, priceListsGeo],
  )

  const isInappropriateStatusForEditing = [SrmPriceListStatus.CANCELED, SrmPriceListStatus.EXPIRED].includes(status!)
  const isDisabled =
    isInappropriateStatusForEditing ||
    !hasPriceListManagementPermission ||
    !isDcFullCovered ||
    (isMpsh && !isMpshPriceListGeoEditable)

  const priceListGeo = useMemo(() => transformGeoFormField.input(priceListsGeo), [priceListsGeo])
  const isGeoEmpty =
    priceListGeo.cities.length === 0 &&
    priceListGeo.distributionCenters.length === 0 &&
    priceListGeo.darkstores.length === 0
  const isTemplatesAvailable =
    hasPriceListManagementPermission && isDcFullCovered && !isGeoEmpty && (!isMpsh || isMpshPriceListGeoEditable)
  const isFooterVisible = !isGeoEmpty && hasPriceListManagementPermission && (!isMpsh || isMpshPriceListGeoEditable)

  const handleEdit = useCallback(async () => {
    setIsLoading(true)

    await new Promise((res) => setTimeout(res, 400))

    setIsLoading(false)

    const handleSuccess = (): void => {
      onClose()
      onEditSuccess()
    }

    openPriceListGeoModal({
      contractId,
      priceList,
      onSuccess: handleSuccess,
    })
  }, [contractId, onClose, onEditSuccess, openPriceListGeoModal, priceList])

  const renderEditButton = useCallback(
    (props?: ButtonPropsType) => (
      <Button iconComponent={<EditIcon />} onClick={handleEdit} {...props}>
        <I18n path="change" />
      </Button>
    ),
    [I18n, handleEdit],
  )

  const renderNote = useCallback(() => {
    if (isLimitedViewerRole) {
      return ''
    }
    if (!hasPriceListManagementPermission) {
      return t('insufficientPermissionsNote')
    }
    if (isMpsh && !isMpshPriceListGeoEditable) {
      return t('mpshNote')
    }
    if (isInappropriateStatusForEditing) {
      return t('inappropriateStatusNote')
    }
    if (!isDcFullCovered) {
      return t('dcCitiesNotFullCoveredNote')
    }
    return ''
  }, [
    isLimitedViewerRole,
    hasPriceListManagementPermission,
    isMpsh,
    isMpshPriceListGeoEditable,
    isInappropriateStatusForEditing,
    isDcFullCovered,
    t,
  ])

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
      {!isDistributionCentersLoading && !isGeoEmpty && !isLimitedViewerRole && (
        <>
          {isDisabled && (
            <Note>
              <Text size="p2" whiteSpace="pre-line">
                {renderNote()}
              </Text>
            </Note>
          )}
          {isMmCoverageIncomplete && (
            <Note>
              <Text size="p2" whiteSpace="pre-line">
                {t('mmCoverageIncompleteNote')}
              </Text>
            </Note>
          )}
          {isMpshPriceListGeoEditable && !isDisabled && <AvailableTransitsNote priceListGeo={priceListsGeo} />}
        </>
      )}
    </GappedFlex>
  )

  const rightContent = useMemo(() => {
    if (isGeoEmpty) {
      return (
        <EmptyState
          button={!isDisabled ? renderEditButton({ size: 'medium' }) : undefined}
          description={isDisabled ? renderNote() : t('emptyState.description')}
          title={t('emptyState.title')}
        />
      )
    }

    const directDistributionCenters: DistributionCenterType[] = []
    const transitDistributionCenters: Record<string, DistributionCenterType[]> = {}

    switch (deliverySchemaCode) {
      case SrmDeliverySchemaCode.DISTRIBUTION_CENTER:
        priceListsGeo.distributionCenters.forEach((priceListGeoDc) => {
          const { dc, transitByDc } = priceListGeoDc

          const item = {
            ...dc,
            cityId: dc.dcCity.id,
            targetCityIds:
              dc.targetCities
                ?.map(({ id }) => id)
                .sort((a, b) => ((cityMap?.[a]?.name ?? '') > (cityMap?.[b]?.name ?? '') ? 1 : -1)) ?? [],
          }

          if (transitByDc) {
            if (!transitDistributionCenters[transitByDc.dcCity.id]) {
              transitDistributionCenters[transitByDc.dcCity.id] = []
            }
            transitDistributionCenters[transitByDc.dcCity.id]?.push(item)
          } else {
            directDistributionCenters.push(item)
          }
        })

        return (
          <GeoSelectCities
            readonly
            distributionCenters={{
              direct: directDistributionCenters,
              transit: transitDistributionCenters,
            }}
            value={priceListGeo}
          />
        )
      case SrmDeliverySchemaCode.DARKSTORE:
        return <GeoSelectDarkstores readonly value={priceListGeo} />
      default:
        return null
    }
  }, [
    isGeoEmpty,
    deliverySchemaCode,
    isDisabled,
    renderEditButton,
    renderNote,
    t,
    priceListsGeo.distributionCenters,
    priceListGeo,
    cityMap,
  ])

  return (
    <Modal isVisible className={styles.PriceListViewGeoModal} onClose={onClose}>
      <ModalHeader>
        <GappedFlex alignItems="center" justifyContent="space-between">
          <ModalTitle>{t('title')}</ModalTitle>
          <GappedFlex gapSize="small">
            {hasGeoChanges && hasPriceListManagementPermission && (
              <ExportGeoChangesButton
                disabled={loading}
                priceListId={priceList.id}
                onChangeLoading={setIsLoading}
                onError={onExportGeoChangesError}
                onSuccess={onExportGeoChangesSuccess}
              />
            )}
            {isTemplatesAvailable && (
              <CopyPasteGeoBlock
                contractId={contractId}
                deliverySchemaCode={deliverySchemaCode}
                isCopyDisabled={loading}
                settingsToCopy={transformCopyPasteData.input({
                  geoInput: priceListGeo,
                })}
              />
            )}
          </GappedFlex>
        </GappedFlex>
      </ModalHeader>

      <PriceListGeoModalContent
        counterBar={!isGeoEmpty && <GeoCounter deliverySchemaCode={deliverySchemaCode} entities={priceListGeo} />}
        isLoading={loading}
        leftContent={leftContent}
        rightContent={rightContent}
      />

      {isFooterVisible && (
        <ModalFooter hasBorder className={styles.Footer}>
          {renderEditButton({ disabled: isDisabled || loading })}
        </ModalFooter>
      )}
    </Modal>
  )
}
