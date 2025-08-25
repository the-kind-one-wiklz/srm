import {
  Chips,
  GappedFlex,
  type SelectBasePropsType,
  SelectField,
  type SelectOnSearchHandlerType,
  type SelectOptionDefaultType,
  Text,
  useFormField,
} from '@ecom-web/react-backoffice-ui'
import { type FC, type ReactNode, useCallback, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { SrmUserRoleCode } from 'src/__generated__/globalTypes'
import type { GetUserQuery } from 'src/entities/User/api/getUser/__generated__/getUser'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useProductCategoriesList } from 'src/shared/model/useProductCategoriesList'
import { useUserInfo } from 'src/shared/ui/UserInfoContext'

import { I18N_ROOT_KEY, ROLES_WITH_CATEGORIES, SELECT_ALL_OPTION_VALUE } from '../config/consts'
import type { UserAsideFormType } from '../config/types'

type UserType = GetUserQuery['srmUser']
type UserCategoryType = UserType['productCategories'][number]

interface UserCategoriesSelectPropsType {
  user: UserType
  canEdit: boolean
}

export const UserCategoriesSelect: FC<UserCategoriesSelectPropsType> = ({ user, canEdit }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UserAside`)

  const [searchQuery, setSearchQuery] = useState('')

  const { categories, loading } = useProductCategoriesList(searchQuery)

  const currentUser = useUserInfo()
  const isSupervisor = currentUser.roleCode === SrmUserRoleCode.SUPERVISOR
  const isCatDirector = currentUser.roleCode === SrmUserRoleCode.CATEGORY_DIRECTOR

  const { watch } = useFormContext<UserAsideFormType>()
  const selectedRole = watch('userRole')

  const {
    field: { ref, value: selectedCategories, onChange },
  } = useFormField<UserAsideFormType, 'productCategoriesIds'>({
    name: 'productCategoriesIds',
    defaultValue: user.productCategories.map(({ id }) => id),
  })

  const userCategoriesMapById = useMemo(
    () =>
      currentUser.productCategories.reduce<Record<UserCategoryType['id'], UserCategoryType>>(
        (acc, curr) => ({ ...acc, [curr.id]: curr }),
        {},
      ),
    [currentUser.productCategories],
  )
  const disabledCategories = useMemo(
    () => (isCatDirector ? user.productCategories.filter(({ id }) => !userCategoriesMapById[id]) : []),
    [isCatDirector, user.productCategories, userCategoriesMapById],
  )

  const options = useMemo<SelectOptionDefaultType<string>[]>(() => {
    if (isSupervisor) {
      return categories.map(({ id, name }) => ({
        label: name,
        value: id,
      }))
    }
    if (isCatDirector) {
      return [
        ...currentUser.productCategories.map((cat) => ({ label: cat.name, value: cat.id })),
        ...disabledCategories.map((cat) => ({ label: cat.name, value: cat.id, isDisabled: true })),
      ].filter(({ label }) => label.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase()))
    }
    return []
  }, [isSupervisor, isCatDirector, categories, currentUser.productCategories, disabledCategories, searchQuery])

  const handleChange: SelectBasePropsType<string>['onChange'] = useCallback(
    (newValues) => {
      if (!newValues || !Array.isArray(newValues)) {
        onChange(disabledCategories.map(({ id }) => id))
        return
      }

      onChange(newValues.filter((value) => value !== SELECT_ALL_OPTION_VALUE))
    },
    [disabledCategories, onChange],
  )

  const onCategorySearch: SelectOnSearchHandlerType = (query) => {
    setSearchQuery(query ?? '')
  }

  const isClearable = isSupervisor ? true : !options.some(({ isDisabled }) => isDisabled === true)

  const chipsData = useMemo(
    () =>
      options.length
        ? selectedCategories.reduce<{ label: ReactNode; value: string }[]>((acc, catId) => {
            const opt = options.find((opt) => opt.value === catId)

            if (opt) {
              return [...acc, { label: opt.label, value: opt.value }]
            }
            return acc
          }, [])
        : [],
    [selectedCategories, options],
  )

  const onChipClose = useCallback(
    (chipValue: string) => {
      const chipIsInUserCategories = userCategoriesMapById[chipValue]

      if (!isSupervisor && !(chipIsInUserCategories && canEdit)) {
        return undefined
      }

      return () => onChange(selectedCategories.filter((categoryId) => chipValue !== categoryId))
    },
    [userCategoriesMapById, isSupervisor, canEdit, selectedCategories, onChange],
  )

  const selectAllOption = useMemo(
    () => ({
      label: t('allCategories'),
      value: SELECT_ALL_OPTION_VALUE,
      isDisabled: options.every(({ isDisabled }) => isDisabled),
    }),
    [options, t],
  )
  const displayedOptions = useMemo(
    () => (options.length ? [{ ...selectAllOption, options }] : []),
    [options, selectAllOption],
  )

  if (!ROLES_WITH_CATEGORIES.includes(selectedRole)) {
    return null
  }

  return (
    <GappedFlex flexDirection="column" gapSize={canEdit ? 'small' : 'xsmall'}>
      <GappedFlex flexDirection="column" gapSize="xsmall">
        {canEdit ? (
          <>
            <Text color="gray" size="a1">
              {t('productCategories')}
            </Text>
            <SelectField<string>
              multiselectable
              searchable
              clearable={isClearable}
              forwardedRef={ref}
              isLoading={currentUser.roleCode === SrmUserRoleCode.SUPERVISOR && loading}
              options={displayedOptions}
              placeholder={
                selectedCategories.length ? t('hasSelectedCategoriesPlaceholder') : t('productCategoriesPlaceholder')
              }
              strategy="fixed"
              value={selectedCategories}
              onChange={handleChange}
              onSearch={onCategorySearch}
            />
          </>
        ) : (
          Boolean(chipsData.length) && (
            <Text color="gray" size="a1">
              {t('productCategories')}
            </Text>
          )
        )}
      </GappedFlex>
      <GappedFlex flexWrap="wrap" gapSize="small">
        {chipsData.map((chip) => (
          <Chips key={chip.value} size="small" onClose={onChipClose(chip.value)}>
            {chip.label}
          </Chips>
        ))}
      </GappedFlex>
    </GappedFlex>
  )
}
