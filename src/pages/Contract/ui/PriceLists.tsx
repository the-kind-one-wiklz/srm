import { type ForwardRefRenderFunction, forwardRef, useCallback, useImperativeHandle, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'

import { ACTIVE_PRICE_LIST_PARAM_NAME } from 'src/entities/PriceList'
import type { HandleImportType } from 'src/features/priceList/importPriceList'
import { PriceListsTable, type PriceListsTableHandleType, type RowClickHandlerType } from 'src/widgets/PriceListsTable'

import { DEFAULT_FILTER_VALUE } from '../config/consts'
import { generatePriceListLink } from '../lib/generatePriceListLink'
import { transformUrlData } from '../model/transformUrlData'

import { PriceListAside } from './PriceListAside/PriceListAside'
import { PriceListsFilter, type PriceListsFilterOnChangeHandlerType } from './PriceListsFilter/PriceListsFilter'

export interface PriceListsHandleType {
  refetch(): void
}

interface PriceListsPropsType {
  contractId: string
  contractEndDate?: string | null
  isManualPriceListsImportForbidden?: boolean
  isUploadAvailable?: boolean
  onImportSuccess?: HandleImportType
}

const PriceListsComponent: ForwardRefRenderFunction<PriceListsHandleType, PriceListsPropsType> = (
  { onImportSuccess, contractId, contractEndDate, isManualPriceListsImportForbidden, isUploadAvailable },
  forwardedRef,
) => {
  const tableRef = useRef<PriceListsTableHandleType>(null)
  const [urlParams, setUrlParams] = useSearchParams(transformUrlData.output(DEFAULT_FILTER_VALUE))

  const priceListId = urlParams.get(ACTIVE_PRICE_LIST_PARAM_NAME) ?? undefined
  const filters = useMemo(() => transformUrlData.input(urlParams), [urlParams])

  const handleChangeFilter = useCallback<PriceListsFilterOnChangeHandlerType>(
    (filterData) => {
      const params = transformUrlData.output(filterData)

      if (priceListId) {
        params[ACTIVE_PRICE_LIST_PARAM_NAME] = priceListId
      }

      setUrlParams(params, { replace: true })
    },
    [setUrlParams, priceListId],
  )

  useImperativeHandle(
    forwardedRef,
    () => ({
      refetch() {
        tableRef.current?.refetch()
      },
    }),
    [tableRef],
  )

  const handleTableRowClick = useCallback<RowClickHandlerType>(
    ({ id: priceListId }) => {
      const newUrlParams = transformUrlData.output(filters)

      newUrlParams[ACTIVE_PRICE_LIST_PARAM_NAME] = priceListId
      setUrlParams(newUrlParams, { replace: true })
    },
    [filters, setUrlParams],
  )

  const handleAsideCloseClick = useCallback(() => {
    const newUrlParams = transformUrlData.output(filters)

    delete newUrlParams[ACTIVE_PRICE_LIST_PARAM_NAME]
    setUrlParams(newUrlParams, { replace: true })
  }, [filters, setUrlParams])

  const handlePlStatusChanged = useCallback(() => {
    tableRef.current?.refetch()
  }, [tableRef])

  return (
    <>
      <PriceListsFilter filters={filters} onChange={handleChangeFilter} />
      <PriceListsTable
        contractEndDate={contractEndDate}
        contractId={contractId}
        filters={filters}
        generatePriceListLink={generatePriceListLink}
        isManualPriceListsImportForbidden={isManualPriceListsImportForbidden}
        isUploadAvailable={isUploadAvailable}
        ref={tableRef}
        selectedItemId={priceListId}
        onImportSuccess={onImportSuccess}
        onRowClick={handleTableRowClick}
      />
      {priceListId && (
        <PriceListAside
          contractId={contractId}
          priceListId={priceListId}
          onClose={handleAsideCloseClick}
          onPlStatusChanged={handlePlStatusChanged}
        />
      )}
    </>
  )
}

export const PriceLists = forwardRef(PriceListsComponent)
