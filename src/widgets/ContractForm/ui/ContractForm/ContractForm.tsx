import {
  Badge,
  Button,
  Flex,
  GappedFlex,
  InputFormField,
  Loader,
  NotFound,
  Text,
  UiForm,
  toast,
  usPhoneTransform,
} from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'
import { FormProvider, type SubmitHandler, useForm } from 'react-hook-form'
import { useUpdateEffect } from 'react-use'

import { SrmContractStatus, SrmOperationCode, type SrmUpdateContractInput } from 'src/__generated__/globalTypes'
import { useGetContactsBySupplierQuery } from 'src/entities/Contact'
import { SelectContactFormField } from 'src/entities/Contact/ui/SelectContactFormField'
import { useGetContractQuery, useUpdateContractMutation } from 'src/entities/Contract'
import { getDateCell } from 'src/shared/lib/getDateCell'
import { getUserName } from 'src/shared/lib/getUserName'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useConfirmExitModal } from 'src/shared/lib/useConfirmExitModal'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { ArrayCell } from 'src/shared/ui/ArrayCell/ArrayCell'
import { CitiesCell } from 'src/shared/ui/CitiesCell'
import { DcCitiesCell } from 'src/shared/ui/DcCitiesCell'
import { IdentifierCell } from 'src/shared/ui/IdentifierCell/IdentifierCell'
import { Permission } from 'src/shared/ui/Permission'
import { SubBlock } from 'src/shared/ui/SubBlock/SubBlock'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

import { I18N_ROOT_KEY } from '../../config/consts'
import { transformFormData } from '../../model/transformFormData'

import styles from './ContractForm.scss'

interface ContractFormPropsType {
  contractId: string
}

interface SupplierContactDataType {
  phone: string | null
  email: string | null
}

export const ContractForm: FC<ContractFormPropsType> = ({ contractId }) => {
  const { t, I18n } = useI18nProvider(I18N_ROOT_KEY)
  const hasViewPersonalDataPermission = usePermission({ operation: SrmOperationCode.VIEW_PERSONAL_DATA })
  const hasContractManagementPermission = usePermission({ operation: SrmOperationCode.CONTRACT_MANAGEMENT })
  const [updateContract, { loading: updateLoading }] = useUpdateContractMutation()

  const { data, loading } = useGetContractQuery({
    variables: { id: contractId, withContact: hasViewPersonalDataPermission },
    fetchPolicy: 'no-cache',
  })
  const { data: supplierContactsData, loading: suppliersContactsLoading } = useGetContactsBySupplierQuery({
    variables: { id: data?.srmContract?.supplier.id ?? '' },
    fetchPolicy: 'no-cache',
    skip: !hasViewPersonalDataPermission || !data?.srmContract?.supplier.id,
  })

  const contractData = data?.srmContract ?? undefined
  const contactPerson = data?.srmContractContact
  const supplierContacts = supplierContactsData?.srmSupplierContacts

  const canEdit = contractData?.status === SrmContractStatus.ACTIVE && hasContractManagementPermission

  const formMethods = useForm<SrmUpdateContractInput>({
    defaultValues: transformFormData.input(contactPerson, contractData?.priceUpdateFrequency),
  })
  const { formState, watch, reset: resetForm, handleSubmit: handleSubmitForm } = formMethods

  const contractPersonId = watch('contactPersonId')

  const supplierContactData = useMemo<SupplierContactDataType>(() => {
    const personData = supplierContacts?.find(({ id }) => id === contractPersonId)

    const result: SupplierContactDataType = {
      phone: null,
      email: null,
    }

    if (personData?.phone) {
      result.phone = `+${usPhoneTransform.input(personData.phone)}`
    }

    if (personData?.email) {
      result.email = personData.email
    }

    return result
  }, [contractPersonId, supplierContacts])

  useUpdateEffect(() => {
    if (contractData) {
      resetForm(transformFormData.input(contactPerson, contractData.priceUpdateFrequency))
    }
  }, [contractData, contactPerson])

  const handleSubmit = useCallback<SubmitHandler<SrmUpdateContractInput>>(
    async (formData) => {
      try {
        const { data, errors } = await updateContract({
          variables: transformFormData.output({ formData, contractId }),
        })

        if (errors) {
          toast.error(<I18n path="errorChange" />)

          return
        }

        toast.success(<I18n path="successChange" values={{ contractNumber: data?.srmUpdateContract.number }} />)
        resetForm(formData)
      } catch (e) {
        toast.error(<I18n path="errorChange" />)
        throw e
      }
    },
    [updateContract, contractId, resetForm, I18n],
  )

  useConfirmExitModal({
    isRouteWatch: formState.isDirty,
  })

  if (loading || suppliersContactsLoading) {
    return <Loader />
  }

  if (!contractData) {
    return <NotFound />
  }

  const {
    supplier,
    cities,
    dcCities,
    startDate,
    endDate,
    categoryManager,
    name,
    number,
    ownBrand,
    vatPayer,
    productCategories,
    priceUpdateFrequency,
  } = contractData

  return (
    <FormProvider<SrmUpdateContractInput> {...formMethods}>
      <UiForm className={styles.Form} onSubmit={handleSubmitForm(handleSubmit)}>
        <GappedFlex className={styles.ContractForm} flexDirection="column" justifyContent="space-between">
          <GappedFlex className={styles.Content} flexDirection="column">
            <SubBlock title={t('title')}>
              {(ownBrand || vatPayer) && (
                <GappedFlex>
                  {vatPayer && <Badge type="cta">{t('vatPayer')}</Badge>}
                  {ownBrand && <Badge type="cta">{t('ownBrand')}</Badge>}
                </GappedFlex>
              )}
              <GappedFlex>
                <Flex fluid>
                  <SubBlockItem title={t('contractName')}>{name}</SubBlockItem>
                </Flex>

                <GappedFlex fluid>
                  <SubBlockItem title={t('contractId')}>
                    <IdentifierCell backgroundColor="grey_100" id={contractId} maxLength={17} />
                  </SubBlockItem>

                  <SubBlockItem title={t('supplierId')}>
                    <IdentifierCell backgroundColor="grey_100" id={supplier.id} maxLength={17} />
                  </SubBlockItem>
                </GappedFlex>
              </GappedFlex>
              <GappedFlex alignItems="center">
                <SubBlockItem title={t('manager')}>{categoryManager && getUserName(categoryManager)}</SubBlockItem>
                <SubBlockItem title={t('validFrom')}>{getDateCell(startDate)}</SubBlockItem>
                <SubBlockItem title={t('supplierINN')}>{supplier.enterpriseNumber}</SubBlockItem>
                <SubBlockItem title={t('categories')}>
                  {productCategories?.length ? <ArrayCell items={productCategories.map(({ name }) => name)} /> : null}
                </SubBlockItem>
              </GappedFlex>
              <GappedFlex alignItems="center">
                <SubBlockItem title={t('contractNumber')}>{number}</SubBlockItem>
                <SubBlockItem title={t('validTo')}>{getDateCell(endDate)}</SubBlockItem>
                <SubBlockItem title={t('dcCities')}>
                  <DcCitiesCell
                    directCities={dcCities.directCities.map(({ name }) => name)}
                    transitCities={dcCities.transitCities.map(({ name }) => name)}
                  />
                </SubBlockItem>
                <SubBlockItem title={t('cities')}>
                  {cities?.length ? <CitiesCell cities={cities.map(({ name }) => name)} /> : null}
                </SubBlockItem>
              </GappedFlex>
            </SubBlock>
            <GappedFlex alignItems="flex-start">
              <Permission operation={SrmOperationCode.VIEW_PERSONAL_DATA}>
                <SubBlock className="flex_1" title={t('contactTitle')}>
                  {canEdit ? (
                    <>
                      <Text color="gray" size="p2">
                        {t('contactLabel')}
                      </Text>
                      <div className={styles.Field}>
                        <SelectContactFormField
                          contacts={supplierContacts ?? []}
                          isLoading={suppliersContactsLoading}
                          name="contactPersonId"
                        />
                      </div>
                    </>
                  ) : (
                    <SubBlockItem title={t('contactPersonName')}>{contactPerson?.name}</SubBlockItem>
                  )}

                  <GappedFlex>
                    <SubBlockItem title={t('phone')}>{supplierContactData.phone}</SubBlockItem>
                    <SubBlockItem title={t('email')}>{supplierContactData.email}</SubBlockItem>
                  </GappedFlex>
                </SubBlock>
              </Permission>
              <SubBlock className="flex_1" title={t('priceChangesTitle')}>
                {canEdit ? (
                  <>
                    <Text color="gray" size="p2">
                      {t('priceChangesLabel')}
                    </Text>
                    <InputFormField
                      className={styles.Field}
                      name="priceUpdateFrequency"
                      placeholder={t('priceChangesPlaceholder')}
                    />
                  </>
                ) : (
                  <SubBlockItem title={t('priceChangesPlaceholder')}>{priceUpdateFrequency}</SubBlockItem>
                )}
              </SubBlock>
            </GappedFlex>
          </GappedFlex>
          {canEdit && (
            <GappedFlex className={styles.Footer} justifyContent="flex-end">
              <Button loading={updateLoading} type="submit">
                <I18n path="save" />
              </Button>
            </GappedFlex>
          )}
        </GappedFlex>
      </UiForm>
    </FormProvider>
  )
}
