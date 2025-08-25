import {
  Aside,
  AsideContent,
  AsideHeader,
  Button,
  EllipsisTooltip,
  Field,
  Flex,
  GappedFlex,
  Loader,
  NotFound,
  SearchInput,
  Tab,
  Tabs,
  Text,
  toast,
  useModal,
} from '@ecom-web/react-backoffice-ui'
import { ReactComponent as EditIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/edit_default.svg'
import { filterQueryData } from '@ecom-web/react-gql'
import { type FC, type ReactElement, useCallback, useMemo, useState } from 'react'
import { useUpdateEffect } from 'react-use'

import {
  SrmOperationCode,
  SrmPriceListSource,
  SrmPriceListStatus,
  SrmPriceListType,
  SrmWarningCode,
} from 'src/__generated__/globalTypes'
import { PriceListSource, PriceListStatusBadge, PriceListType, useGetPriceListQuery } from 'src/entities/PriceList'
import { CancelPriceListButton } from 'src/features/priceList/cancelPriceList'
import { ExportPriceListsButton } from 'src/features/priceList/exportPriceLists'
import { type UpdateGeoPriceListPropsType, useUpdateGeoPriceList } from 'src/features/priceList/updateGeoPriceList'
import { UpdatePriceListModal } from 'src/features/priceList/updatePriceList'
import { useActivatePriceList } from 'src/features/priceList/аctivatePriceList'
import { getDateCell } from 'src/shared/lib/getDateCell'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'
import { PriceListInfo } from 'src/widgets/PriceListInfo'
import { PriceListPositionsTable } from 'src/widgets/PriceListPositionsTable'

import { generatePriceListLink } from '../../lib/generatePriceListLink'
import { PriceListNotes } from '../PriceListNotes/PriceListNotes'

import styles from './PriceListAside.scss'

enum AsideTabs {
  POSITIONS = 'positions',
  INFO = 'info',
}

export interface PriceListAsidePropsType {
  contractId: string
  priceListId: string
  onClose(): void
  onPlStatusChanged(): void
}

export const PriceListAside: FC<PriceListAsidePropsType> = ({
  contractId,
  priceListId,
  onClose,
  onPlStatusChanged,
}) => {
  const { t } = useI18nProvider('pages.Contract.PriceListAside')
  const [search, setSearch] = useState<string>()
  const [activeTab, setActiveTab] = useState<AsideTabs>(AsideTabs.POSITIONS)
  const { data, loading, refetch } = useGetPriceListQuery({
    variables: {
      contractId,
      priceListsId: [priceListId],
    },
  })
  const updatePriceListEndDate = useModal(UpdatePriceListModal)

  const priceList = useMemo(() => (data ? filterQueryData(data.priceLists)[0] : undefined), [data])
  const filter = useMemo(() => ({ searchQuery: search }), [search])

  const hasPriceListManagementPermission = usePermission({
    operation: SrmOperationCode.PRICE_LIST_MANAGEMENT,
  })
  const hasViewPricesPermission = usePermission({
    operation: SrmOperationCode.VIEW_PRICES,
  })

  const handlePlStatusChanged = useCallback(() => {
    void refetch()
    onPlStatusChanged()
  }, [refetch, onPlStatusChanged])

  const { activatePriceList, isLoading: isActivateLoading } = useActivatePriceList()

  const handleActivate = useCallback(() => {
    if (!priceList) {
      return
    }

    activatePriceList({
      contractId,
      generatePriceListLink,
      priceList,
    })
  }, [activatePriceList, contractId, priceList])

  const handleSuccessUpdateGeo = useCallback(() => {
    toast.success(t('successUpdateGeoMessage'))
    void refetch()
  }, [refetch, t])

  const { updateGeoPriceList } = useUpdateGeoPriceList({ onSuccess: handleSuccessUpdateGeo })

  const handleGeoClick = useCallback(
    (initialMode?: UpdateGeoPriceListPropsType['initialMode']) => {
      if (!priceList) {
        return
      }

      updateGeoPriceList({
        contractId,
        priceList,
        initialMode,
      })
    },
    [contractId, priceList, updateGeoPriceList],
  )

  useUpdateEffect(() => {
    setActiveTab(AsideTabs.POSITIONS)
  }, [priceListId])

  const renderContent = (): ReactElement => {
    if (loading) {
      return <Loader />
    }

    if (!priceList) {
      return <NotFound />
    }

    const { status, name, activationDate, source, startDate, endDate, id, warnings, type, priceListsGeo } = priceList

    const isMpsh = source === SrmPriceListSource.MPSH
    const isManual = source === SrmPriceListSource.MANUAL
    const isActivationDisabled =
      type === SrmPriceListType.PROMO && warnings.some(({ code }) => code === SrmWarningCode.MISSING_REGULAR_PRICE)
    const isActivationAvailable =
      (status === SrmPriceListStatus.INACTIVE && hasPriceListManagementPermission && isManual) || isActivationDisabled
    const isInappropriateStatusForEditing = [SrmPriceListStatus.CANCELED, SrmPriceListStatus.EXPIRED].includes(status!)
    const isEditAvailable = !isInappropriateStatusForEditing && hasPriceListManagementPermission && isManual

    return (
      <>
        <AsideHeader className={styles.AsideHeader}>
          <GappedFlex alignItems="center">
            <div className={styles.Title}>
              <EllipsisTooltip>{name}</EllipsisTooltip>
            </div>

            <GappedFlex className={styles.NoShrink} gapSize="xsmall">
              <PriceListType color="gray" type={type} />
              {isMpsh && (
                <>
                  <Text color="gray">•</Text>
                  <PriceListSource color="gray" source={source} />
                </>
              )}
            </GappedFlex>

            <PriceListStatusBadge status={status!} />
          </GappedFlex>
        </AsideHeader>
        <AsideContent noPadding>
          <GappedFlex className={styles.Offsets} flexDirection="column">
            <GappedFlex>
              <SubBlockItem title={t('startDate')}>{getDateCell(startDate)}</SubBlockItem>
              <SubBlockItem title={t('activationDate')}>{getDateCell(activationDate)}</SubBlockItem>
              <GappedFlex fluid alignItems="center" gapSize="small">
                <SubBlockItem className={styles.EndDateBlock} title={t('endDate')}>
                  {getDateCell(endDate)}
                </SubBlockItem>

                {isEditAvailable && (
                  <Button
                    color="ghost"
                    iconComponent={<EditIcon />}
                    size="small"
                    onClick={() => updatePriceListEndDate({ priceList })}
                  />
                )}
              </GappedFlex>
            </GappedFlex>
            {hasPriceListManagementPermission && (
              <PriceListNotes
                isInappropriateStatusForEditing={isInappropriateStatusForEditing}
                priceListGeo={priceListsGeo}
                source={source}
                type={type}
                warnings={warnings}
                onGeoClick={() => handleGeoClick('edit')}
              />
            )}
            <GappedFlex gapSize="small">
              {isActivationAvailable && (
                <Button disabled={isActivationDisabled} size="medium" onClick={handleActivate}>
                  {t('activationButton')}
                </Button>
              )}

              {hasViewPricesPermission && <ExportPriceListsButton filters={{ contractId, ids: [id] }} />}

              {isEditAvailable && <CancelPriceListButton priceListId={id} />}
            </GappedFlex>
            {hasViewPricesPermission && (
              <Tabs>
                {[AsideTabs.POSITIONS, AsideTabs.INFO].map((tab) => (
                  <Tab isActive={activeTab === tab} key={tab} onClick={() => setActiveTab(tab)}>
                    {t(`tabs.${tab}`)}
                  </Tab>
                ))}
              </Tabs>
            )}
          </GappedFlex>

          {hasViewPricesPermission ? (
            <>
              {activeTab === AsideTabs.POSITIONS && (
                <>
                  <Flex className={styles.Offsets}>
                    <Field>
                      <SearchInput placeholder={t('searchPlaceholder')} value={search} onChange={setSearch} />
                    </Field>
                  </Flex>
                  <PriceListPositionsTable
                    canEdit={isEditAvailable}
                    canRemove={isEditAvailable}
                    filter={filter}
                    hasPriceListManagementPermission={hasPriceListManagementPermission}
                    isMpsh={isMpsh}
                    priceListId={priceListId}
                    priceListType={type}
                    priceListsGeo={priceListsGeo}
                    onPlStatusChanged={handlePlStatusChanged}
                  />
                </>
              )}

              {activeTab === AsideTabs.INFO && (
                <PriceListInfo className={styles.Offsets} priceList={priceList} onGeoClick={() => handleGeoClick()} />
              )}
            </>
          ) : (
            <PriceListInfo className={styles.Offsets} priceList={priceList} onGeoClick={() => handleGeoClick()} />
          )}

          {isActivateLoading && <Loader />}
        </AsideContent>
      </>
    )
  }

  return (
    <Aside viewport="half" onClose={onClose}>
      {renderContent()}
    </Aside>
  )
}
