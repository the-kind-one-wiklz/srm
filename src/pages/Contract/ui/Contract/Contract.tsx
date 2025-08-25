import {
  BackButton,
  Button,
  EllipsisTooltip,
  GappedFlex,
  InfoBlock,
  Loader,
  NavBarTabs,
  NotFound,
  Page,
  PageContent,
  PageHeader,
  Text,
  toast,
} from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo, useRef } from 'react'
import { Route, Routes, generatePath, useLocation, useMatch, useParams } from 'react-router-dom'

import { SrmContractStatus, SrmOperationCode } from 'src/__generated__/globalTypes'
import { CONTRACT_STATE_MAP, ContractStatusBadge, useGetContractQuery } from 'src/entities/Contract'
import { DownloadTasksButton } from 'src/entities/DownloadTask'
import { type HandleImportType, ImportPriceListButton } from 'src/features/priceList/importPriceList'
import { useUpdateGeoPriceList } from 'src/features/priceList/updateGeoPriceList'
import { SRM_ROLES } from 'src/shared/config/roles'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { Counter } from 'src/shared/ui/Counter/Counter'
import { ContractForm } from 'src/widgets/ContractForm'

import { I18N_ROOT_KEY } from '../../config/consts'
import { CONTRACT_PRICE_LISTS_ROUTE, CONTRACT_ROUTE, CONTRACT_TAB_ROUTE, PRICE_LIST_ROUTE } from '../../config/routes'
import { PriceLists, type PriceListsHandleType } from '../PriceLists'

import styles from './Contract.scss'

interface ContractPropsType {
  onContractsNavigate?(params: { status: 'active' | 'inactive' }): void
  onSuppliersNavigate(params: { supplierId: string }): void
}

export const Contract: FC<ContractPropsType> = ({ onContractsNavigate, onSuppliersNavigate }) => {
  const { t, I18n } = useI18nProvider(I18N_ROOT_KEY)
  const { contractId = '' } = useParams()
  const priceListRef = useRef<PriceListsHandleType>(null)
  const hasPriceListManagementPermission = usePermission({ operation: SrmOperationCode.PRICE_LIST_MANAGEMENT })
  const location = useLocation()
  const { params: { tab = undefined } = {} } = useMatch(CONTRACT_TAB_ROUTE) ?? {}

  const doesAnyHistoryEntryExist = location.key !== 'default'

  const { data, error, loading } = useGetContractQuery({ variables: { id: contractId, withContact: false } })
  const isPriceListTab = tab === 'price-lists'

  const priceListCounter = useMemo(() => {
    if (!data?.srmContract?.hasWarnings || !hasPriceListManagementPermission) {
      return null
    }

    return <Counter />
  }, [data?.srmContract?.hasWarnings, hasPriceListManagementPermission])

  const tabs = useMemo(
    () => [
      {
        title: t('tabs.contractDetails'),
        to: generatePath(CONTRACT_ROUTE, { contractId, '*': null }),
        end: true,
        replace: true,
      },
      {
        title: (
          <GappedFlex gapSize="xsmall">
            {t('tabs.priceLists')}
            {priceListCounter}
          </GappedFlex>
        ),
        to: generatePath(CONTRACT_PRICE_LISTS_ROUTE, { contractId, '*': null }),
        replace: true,
      },
    ],
    [t, contractId, priceListCounter],
  )

  const refetchPriceLists = useCallback(() => {
    priceListRef.current?.refetch()
  }, [priceListRef])

  const handleSupplierNavigate = useCallback(() => {
    const supplierId = data?.srmContract?.supplier.id

    if (supplierId) {
      onSuppliersNavigate({ supplierId })
    }
  }, [onSuppliersNavigate, data])

  const handleGeoPriceListClose = useCallback(() => {
    toast.success(t('successPriceListImportMessage'))
  }, [t])

  const { updateGeoPriceList } = useUpdateGeoPriceList({
    onSuccess: refetchPriceLists,
    onClose: handleGeoPriceListClose,
  })

  const handleImportSuccess = useCallback<HandleImportType>(
    (priceList) => {
      refetchPriceLists()

      if (priceList) {
        updateGeoPriceList({
          contractId,
          priceList,
          initialMode: 'edit',
          isImport: true,
        })
      }
    },
    [updateGeoPriceList, contractId, refetchPriceLists],
  )

  const handleClickBackButton = useCallback(() => {
    if (data?.srmContract?.status && CONTRACT_STATE_MAP.inactive.includes(data.srmContract.status)) {
      onContractsNavigate?.({ status: 'inactive' })
    } else {
      onContractsNavigate?.({ status: 'active' })
    }
  }, [data, onContractsNavigate])

  if (loading) {
    return <Loader />
  }

  if (error ?? !data?.srmContract) {
    return <NotFound />
  }

  const {
    endDate,
    status,
    supplier: { name, isManualPriceListsImportForbidden },
  } = data.srmContract

  const isUploadAvailable = hasPriceListManagementPermission && status === SrmContractStatus.ACTIVE

  return (
    <Page permissionRoles={SRM_ROLES}>
      <PageHeader>
        <GappedFlex fluid alignItems="center" justifyContent="space-between">
          <GappedFlex alignItems="center" className="flex_1 over_hide">
            <BackButton onClick={doesAnyHistoryEntryExist ? undefined : handleClickBackButton} />
            <ContractStatusBadge status={status} />
            <Text className={styles.ContractName} color="gray">
              <I18n path="contractName" />
            </Text>
            <div className="over_hide">
              <EllipsisTooltip placement="bottom">{name}</EllipsisTooltip>
            </div>
            <Button color="ghost" size="small" onClick={handleSupplierNavigate}>
              <I18n path="supplierButton" />
            </Button>
          </GappedFlex>
          <GappedFlex>
            {isPriceListTab && isUploadAvailable && (
              <ImportPriceListButton
                color="secondary"
                contractEndDate={endDate}
                contractId={contractId}
                disabled={isManualPriceListsImportForbidden}
                disabledTooltip={t('manualImportDisabledTooltip')}
                onImport={handleImportSuccess}
              />
            )}

            <DownloadTasksButton />
          </GappedFlex>
        </GappedFlex>
      </PageHeader>
      <PageContent>
        {isManualPriceListsImportForbidden && isUploadAvailable && (
          <div className={styles.ManualPriceListsImportForbidden}>
            <InfoBlock title={t('manualPriceListsImportForbidden')} />
          </div>
        )}
        <NavBarTabs className={styles.NavBar} items={tabs} />
        <Routes>
          <Route index element={<ContractForm contractId={contractId} />} />
          <Route
            element={
              <PriceLists
                contractEndDate={endDate}
                contractId={contractId}
                isManualPriceListsImportForbidden={isManualPriceListsImportForbidden}
                isUploadAvailable={isUploadAvailable}
                ref={priceListRef}
                onImportSuccess={handleImportSuccess}
              />
            }
            path={PRICE_LIST_ROUTE}
          />
        </Routes>
      </PageContent>
    </Page>
  )
}
