import {
  Aside,
  AsideContent,
  AsideFooter,
  AsideHeader,
  AsideTitle,
  Badge,
  Button,
  EmptyState,
  GappedFlex,
  InfoBlock,
  Loader,
  Text,
  UiForm,
  toast,
} from '@ecom-web/react-backoffice-ui'
import { filterQueryData } from '@ecom-web/react-gql'
import _cloneDeep from 'lodash/cloneDeep'
import { type FC, type ReactElement, useCallback, useMemo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useUpdateEffect } from 'react-use'

import { SrmOperationCode } from 'src/__generated__/globalTypes'
import { useGetContactsBySupplierQuery } from 'src/entities/Contact'
import {
  GetSuppliersDocument,
  SupplierInfo,
  useGetSupplierQuery,
  useUpdateSupplierMutation,
} from 'src/entities/Supplier'
import { PriceListsImportPossibilityToggle } from 'src/features/supplier/updateManualPriceListsImportPossibility'
import { getDateString } from 'src/shared/lib/getDateString'
import { getUserName } from 'src/shared/lib/getUserName'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useConfirmExitModal } from 'src/shared/lib/useConfirmExitModal'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { ArrayCell } from 'src/shared/ui/ArrayCell/ArrayCell'
import { IdentifierCell } from 'src/shared/ui/IdentifierCell/IdentifierCell'
import { SubBlock } from 'src/shared/ui/SubBlock/SubBlock'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

import { I18N_ROOT_KEY } from '../config/consts'
import type { FormDataType } from '../config/types'
import { transformData } from '../model/transformData'

import { ContactsBlock } from './ContactsBlock'
import { SelectCategoryManagerField } from './SelectCategoryManagerField'
import { SupplierForm } from './SupplierForm/SupplierForm'

interface SupplierAsidePropsType {
  onClose(): void
  supplierId: string
  supplierQueryParamName: string
  onNavigateContracts(params: { supplierId: string }): void
}

export const SupplierAside: FC<SupplierAsidePropsType> = ({
  supplierId,
  supplierQueryParamName,
  onClose,
  onNavigateContracts,
}) => {
  const { t, I18n } = useI18nProvider(I18N_ROOT_KEY)
  const hasSupplierManagementPermission = usePermission({ operation: SrmOperationCode.SUPPLIER_MANAGEMENT })
  const hasViewPersonalDataPermission = usePermission({ operation: SrmOperationCode.VIEW_PERSONAL_DATA })
  const hasManualPriceListsImportPossibilityManagement = usePermission({
    operation: SrmOperationCode.MANUAL_PRICE_LISTS_IMPORT_POSSIBILITY_MANAGEMENT,
  })
  const { data, loading, refetch, updateQuery } = useGetSupplierQuery({
    variables: { ids: [supplierId], withActiveContracts: hasManualPriceListsImportPossibilityManagement },
    fetchPolicy: 'network-only',
  })
  const {
    data: contactPersonsData,
    loading: contactPersonsLoading,
    refetch: refetchContactPersons,
  } = useGetContactsBySupplierQuery({
    variables: {
      id: supplierId,
    },
    skip: !supplierId || !hasViewPersonalDataPermission,
    fetchPolicy: 'network-only',
  })

  const hasActiveContracts = !!data?.srmContracts?.totalCount

  const contactPersons = contactPersonsData?.srmSupplierContacts
  const supplierData = useMemo(() => (data ? filterQueryData(data.srmSuppliers)[0] : undefined), [data])
  const [updateSupplier, { loading: isUpdateLoading }] = useUpdateSupplierMutation({
    refetchQueries: [GetSuppliersDocument],
  })

  const hasPriceListManagementPermission = usePermission({
    operation: SrmOperationCode.PRICE_LIST_MANAGEMENT,
  })

  const formMethods = useForm({ defaultValues: transformData.input(supplierData, contactPersons) })

  useUpdateEffect(() => {
    formMethods.reset(transformData.input(supplierData, contactPersons))
  }, [supplierData, contactPersons])

  useConfirmExitModal({
    isRouteWatch: formMethods.formState.isDirty,
    entityQueryParamName: supplierQueryParamName,
  })

  const categoryManagerMap = useMemo(
    () => ({
      [supplierData?.categoryManager?.id ?? '']: supplierData?.categoryManager
        ? getUserName({ ...supplierData.categoryManager })
        : '',
    }),
    [supplierData],
  )

  const handleChangeImportPossibility = useCallback(
    (isForbidden: boolean) => {
      updateQuery((previousData) => {
        const clonedData = _cloneDeep(previousData)
        if (clonedData.srmSuppliers.edges?.[0]?.node) {
          clonedData.srmSuppliers.edges[0].node.isManualPriceListsImportForbidden = isForbidden
        }
        return clonedData
      })
    },
    [updateQuery],
  )

  const handleContractsClick = useCallback(() => {
    onNavigateContracts({ supplierId })
  }, [supplierId, onNavigateContracts])

  const handleSubmit = useCallback(
    async (formData: FormDataType) => {
      try {
        const { errors } = await updateSupplier({
          variables: {
            id: supplierId,
            supplierParams: {
              ...formData,
            },
          },
        })

        if (errors) {
          toast.error(<I18n path="errorSave" />)

          return
        }

        toast.success(<I18n path="successSave" />)
        void refetch()
        void refetchContactPersons()
      } catch (e) {
        toast.error(<I18n path="errorSave" />)
        throw e
      }
    },
    [updateSupplier, supplierId, I18n, refetch, refetchContactPersons],
  )

  const renderContent = (): ReactElement => {
    if (loading || contactPersonsLoading) {
      return <Loader />
    }

    if (!supplierData) {
      return <EmptyState title={t('notFound')} />
    }

    const {
      categoryManager,
      legalName,
      kpp,
      enterpriseNumber,
      legalAddress,
      name,
      edoFrom,
      ediFrom,
      productCategories,
      isManualPriceListsImportForbidden,
    } = supplierData

    return (
      <FormProvider<FormDataType> {...formMethods}>
        <UiForm onSubmit={formMethods.handleSubmit(handleSubmit)}>
          <AsideHeader>
            <GappedFlex flexDirection="column">
              <GappedFlex alignItems="center">
                <AsideTitle>{name}</AsideTitle>
                <Button color="ghost" size="small" onClick={handleContractsClick}>
                  <I18n path="contractsButton" />
                </Button>
              </GappedFlex>
            </GappedFlex>
          </AsideHeader>
          <AsideContent>
            <GappedFlex flexDirection="column">
              <GappedFlex flexDirection="column" gapSize="small">
                <GappedFlex>
                  <Text color="gray">{t('id')}</Text>
                  <Text as="div">
                    <IdentifierCell id={supplierId} />
                  </Text>
                </GappedFlex>
                {(edoFrom ?? ediFrom) && (
                  <GappedFlex>
                    {edoFrom && <Badge>{t('edoFrom', { dateString: getDateString(edoFrom) })}</Badge>}
                    {ediFrom && <Badge>{t('ediFrom', { dateString: getDateString(ediFrom) })}</Badge>}
                  </GappedFlex>
                )}
              </GappedFlex>
              {isManualPriceListsImportForbidden &&
                !hasManualPriceListsImportPossibilityManagement &&
                hasPriceListManagementPermission && <InfoBlock title={t('manualPriceListsImportForbidden')} />}
              {hasManualPriceListsImportPossibilityManagement && hasActiveContracts && (
                <PriceListsImportPossibilityToggle
                  isForbidden={isManualPriceListsImportForbidden}
                  supplierId={supplierId}
                  supplierName={name}
                  onSuccess={handleChangeImportPossibility}
                />
              )}
              <SubBlock title={t('managerLabel')}>
                {hasSupplierManagementPermission ? (
                  <SelectCategoryManagerField valueMap={categoryManagerMap} />
                ) : (
                  <SubBlockItem title={t('categoryManagerName')}>
                    {categoryManager && getUserName({ ...categoryManager })}
                  </SubBlockItem>
                )}
              </SubBlock>
              <SupplierInfo
                TIN={enterpriseNumber}
                address={legalAddress}
                kpp={kpp}
                name={legalName}
                productCategoryNames={
                  productCategories.length ? <ArrayCell items={productCategories.map(({ name }) => name)} /> : null
                }
              />
              {hasViewPersonalDataPermission && (
                <>
                  {hasSupplierManagementPermission ? (
                    <SupplierForm />
                  ) : (
                    <ContactsBlock contactPersons={contactPersons ?? []} />
                  )}
                </>
              )}
            </GappedFlex>
          </AsideContent>
          {hasSupplierManagementPermission && (
            <AsideFooter>
              <Button
                color={formMethods.formState.isDirty ? 'primary' : 'secondary'}
                loading={isUpdateLoading}
                type="submit"
              >
                <I18n path="save" />
              </Button>
            </AsideFooter>
          )}
        </UiForm>
      </FormProvider>
    )
  }

  return (
    <Aside viewport="half" onClose={onClose}>
      {renderContent()}
    </Aside>
  )
}
