import { ContextMenu, type ContextMenuItemType, toast, useModal } from '@ecom-web/react-backoffice-ui'
import _noop from 'lodash/noop'
import { type FC, type MouseEventHandler, useCallback, useEffect, useMemo } from 'react'

import {
  SrmOperationCode,
  SrmPriceListSource,
  SrmPriceListStatus,
  SrmPriceListType,
  SrmWarningCode,
} from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import { useCancelPriceList } from 'src/features/priceList/cancelPriceList'
import { useExportPriceLists } from 'src/features/priceList/exportPriceLists'
import { useUpdateGeoPriceList } from 'src/features/priceList/updateGeoPriceList'
import { UpdatePriceListModal } from 'src/features/priceList/updatePriceList'
import { type GeneratePriceListLinkType, useActivatePriceList } from 'src/features/priceList/аctivatePriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'

import { I18N_ROOT_KEY } from '../config/consts'

type ContextMenuItems = Record<'export' | 'activate' | 'editGeo' | 'editDate' | 'remove', ContextMenuItemType>

interface ControlCellPropsType {
  contractId: string
  data: PriceListFragment
  onChangeLoading(isLoading: boolean): void
  refetch(): void
  generatePriceListLink: GeneratePriceListLinkType
}

export const ControlCell: FC<ControlCellPropsType> = ({
  data,
  onChangeLoading,
  refetch,
  contractId,
  generatePriceListLink,
}) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  const { id, status, type, source, warnings } = data
  const isPromoImport = type === SrmPriceListType.PROMO_IMPORT

  const hasPriceListManagementPermission = usePermission({
    operation: SrmOperationCode.PRICE_LIST_MANAGEMENT,
  })
  const hasViewPricesPermission = usePermission({
    operation: SrmOperationCode.VIEW_PRICES,
  })

  const handleSuccessUpdateGeo = useCallback(() => {
    toast.success(t('successUpdateGeoMessage'))
    refetch()
  }, [refetch, t])

  const { cancelPriceList, isLoading: isCancelLoading } = useCancelPriceList({
    cancelButtonContent: t('cancel.cancelButtonContent'),
    onSuccess: refetch,
  })
  const { activatePriceList, isLoading: isActivateLoading } = useActivatePriceList()
  const { updateGeoPriceList } = useUpdateGeoPriceList({
    onSuccess: handleSuccessUpdateGeo,
  })
  const { exportPriceLists } = useExportPriceLists()
  const updatePriceListEndDate = useModal(UpdatePriceListModal)

  const isLoading = isCancelLoading || isActivateLoading

  useEffect(() => {
    onChangeLoading(isLoading)
  }, [isLoading, onChangeLoading])

  const stopPropagation = useCallback<MouseEventHandler<HTMLDivElement>>((e) => {
    e.stopPropagation()
  }, [])

  const handleExport = useCallback(
    () =>
      exportPriceLists({
        contractId,
        ids: [id],
      }),
    [contractId, id, exportPriceLists],
  )

  const handleEditDateClick = useCallback(() => {
    updatePriceListEndDate({ priceList: data })
  }, [data, updatePriceListEndDate])

  const handleEditGeoClick = useCallback(() => {
    updateGeoPriceList({
      contractId,
      priceList: data,
    })
  }, [data, updateGeoPriceList, contractId])

  const handleActivateClick = useCallback(() => {
    activatePriceList({
      contractId,
      isTableSource: true,
      priceList: data,
      generatePriceListLink,
    })
  }, [activatePriceList, contractId, data, generatePriceListLink])

  const hasPromoMissingRegularPriceWarning =
    type === SrmPriceListType.PROMO && warnings.some(({ code }) => code === SrmWarningCode.MISSING_REGULAR_PRICE)

  const contextMenuItems = useMemo<ContextMenuItems>(
    () => ({
      export: {
        title: t('exportText'),
        onClick: handleExport,
      },
      activate: {
        tooltip: hasPromoMissingRegularPriceWarning ? t('warnings.MISSING_REGULAR_PRICE') : undefined,
        title: t('activateText'),
        onClick: handleActivateClick,
        isDisabled: hasPromoMissingRegularPriceWarning,
      },
      editGeo: {
        title: t('editGeo'),
        isDisabled: isPromoImport,
        onClick: handleEditGeoClick,
      },
      editDate: {
        title: t('editDate'),
        onClick: handleEditDateClick,
      },
      remove: {
        title: t('deleteButton'),
        isWarning: true,
        onClick: () => cancelPriceList({ id }),
      },
    }),
    [
      t,
      handleExport,
      handleActivateClick,
      isPromoImport,
      handleEditGeoClick,
      handleEditDateClick,
      cancelPriceList,
      id,
      hasPromoMissingRegularPriceWarning,
    ],
  )

  const items = useMemo<ContextMenuItemType[]>(() => {
    if (!hasViewPricesPermission) {
      return [contextMenuItems.editGeo]
    }
    if (isPromoImport) {
      return [contextMenuItems.export]
    }
    if (!hasPriceListManagementPermission || source === SrmPriceListSource.MPSH) {
      return [contextMenuItems.export, contextMenuItems.editGeo]
    }

    switch (status) {
      case SrmPriceListStatus.INACTIVE:
        return [
          contextMenuItems.export,
          contextMenuItems.activate,
          contextMenuItems.editGeo,
          contextMenuItems.editDate,
          contextMenuItems.remove,
        ]
      case SrmPriceListStatus.ACTIVE:
      case SrmPriceListStatus.PLANNED:
        return [contextMenuItems.export, contextMenuItems.editGeo, contextMenuItems.editDate, contextMenuItems.remove]
      case SrmPriceListStatus.EXPIRED:
        return [contextMenuItems.export, contextMenuItems.editGeo]
      case SrmPriceListStatus.CANCELED:
        return [contextMenuItems.export, contextMenuItems.editGeo]
      default:
        return []
    }
  }, [
    contextMenuItems.activate,
    contextMenuItems.editDate,
    contextMenuItems.editGeo,
    contextMenuItems.export,
    contextMenuItems.remove,
    hasPriceListManagementPermission,
    hasViewPricesPermission,
    isPromoImport,
    source,
    status,
  ])

  return (
    <div onClick={stopPropagation}>
      <ContextMenu buttonColor="secondary" items={items} />
    </div>
  )
}
