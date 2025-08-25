import { GappedFlex, Page, PageContent, PageFilter, PageHeader } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { DownloadTasksButton } from 'src/entities/DownloadTask'
import { SupplierAside } from 'src/widgets/SupplierAsside'
import { SuppliersTable, type SuppliersTableOnSupplierClickHandlerType } from 'src/widgets/SuppliersTable'

import { ACTIVE_ITEM_PARAM_NAME, DEFAULT_FILTER_VALUE } from '../config/consts'
import { transformUrlData } from '../lib/transformUrlData'

import { SuppliersFilter, type SuppliersFilterOnChangeHandlerType } from './SuppliersFilter/SuppliersFilter'

export interface SuppliersPropsType {
  onNavigateContracts(params: { supplierId: string }): void
}

export const Suppliers: FC<SuppliersPropsType> = ({ onNavigateContracts }) => {
  const [urlParams, setUrlParams] = useSearchParams(transformUrlData.output(DEFAULT_FILTER_VALUE))

  const supplierId = urlParams.get(ACTIVE_ITEM_PARAM_NAME) ?? undefined
  const filter = useMemo(() => transformUrlData.input(urlParams), [urlParams])

  const handleChangeFilter = useCallback<SuppliersFilterOnChangeHandlerType>(
    (filterData) => {
      const params = transformUrlData.output(filterData)

      if (supplierId) {
        params[ACTIVE_ITEM_PARAM_NAME] = supplierId
      }

      setUrlParams(params, { replace: true })
    },
    [setUrlParams, supplierId],
  )

  const handleSupplierClick = useCallback<SuppliersTableOnSupplierClickHandlerType>(
    (supplierId) => {
      const newUrlParams = transformUrlData.output(filter)

      newUrlParams[ACTIVE_ITEM_PARAM_NAME] = supplierId

      setUrlParams(newUrlParams, { replace: true })
    },
    [setUrlParams, filter],
  )

  const handleAsideClose = useCallback(() => {
    const newUrlParams = transformUrlData.output(filter)

    delete newUrlParams[ACTIVE_ITEM_PARAM_NAME]

    setUrlParams(newUrlParams, { replace: true })
  }, [setUrlParams, filter])

  return (
    <Page>
      <PageHeader>
        <GappedFlex fluid alignItems="center" justifyContent="flex-end">
          <DownloadTasksButton />
        </GappedFlex>
      </PageHeader>
      <PageFilter>
        <SuppliersFilter value={filter} onChange={handleChangeFilter} />
      </PageFilter>
      <PageContent>
        <SuppliersTable activeId={supplierId} filter={filter} onSupplierClick={handleSupplierClick} />
      </PageContent>
      {supplierId && (
        <SupplierAside
          supplierId={supplierId}
          supplierQueryParamName={ACTIVE_ITEM_PARAM_NAME}
          onClose={handleAsideClose}
          onNavigateContracts={onNavigateContracts}
        />
      )}
    </Page>
  )
}
