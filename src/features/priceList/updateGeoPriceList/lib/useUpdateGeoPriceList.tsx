import { useModal } from '@ecom-web/react-backoffice-ui'
import { useCallback } from 'react'

import { useDownloadTasksContext } from 'src/entities/DownloadTask'
import type { PriceListFragment } from 'src/entities/PriceList'

import { PriceListGeoModal } from '../ui/PriceListGeoModal/PriceListGeoModal'
import { PriceListViewGeoModal } from '../ui/PriceListViewGeoModal/PriceListViewGeoModal'

export interface UpdateGeoPriceListPropsType {
  contractId: string
  priceList: PriceListFragment
  initialMode?: 'view' | 'edit'
  isImport?: boolean
}

type UpdateGeoPriceListType = (props: UpdateGeoPriceListPropsType) => void

type UseUpdateGeoPriceListType = (params: { onSuccess(): void; onClose?(): void }) => {
  updateGeoPriceList: UpdateGeoPriceListType
}

export const useUpdateGeoPriceList: UseUpdateGeoPriceListType = ({ onSuccess, onClose }) => {
  const openPriceListGeoModal = useModal(PriceListGeoModal, { onClose })
  const openPriceListViewGeoModal = useModal(PriceListViewGeoModal, { onClose })

  // FIXME: до обновления на backofice ui до 15 версии
  // мы не можем использовать DownloadTasksContext в модальных окнах открытых через useModal
  // по причине потери контекста, так как DownloadTasksContext находится ниже ModalProvider
  //
  // После обновления до 15 версии перенести в компонент ExportGeoChangesButton
  const { onAddDownloadTask, onError: onExportGeoChangesError } = useDownloadTasksContext()

  const updateGeoPriceList = useCallback<UpdateGeoPriceListType>(
    ({ contractId, priceList, isImport, initialMode = 'view' }) => {
      if (initialMode === 'edit') {
        return openPriceListGeoModal({
          contractId,
          priceList,
          onSuccess,
          isImport,
        })
      }

      openPriceListViewGeoModal({
        contractId,
        priceList,
        onExportGeoChangesSuccess: (data) => onAddDownloadTask(data.srmGeneratePriceListGeoHistory.id),
        onExportGeoChangesError,
        onEditSuccess: onSuccess,
      })
    },
    [openPriceListViewGeoModal, onExportGeoChangesError, onSuccess, openPriceListGeoModal, onAddDownloadTask],
  )

  return { updateGeoPriceList }
}
