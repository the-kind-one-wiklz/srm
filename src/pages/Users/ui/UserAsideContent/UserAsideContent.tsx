import {
  AsideContent,
  AsideFooter,
  Button,
  CopyBlock,
  Flex,
  GappedFlex,
  Tab,
  Tabs,
  Text,
  Tooltip,
  toast,
  useModal,
} from '@ecom-web/react-backoffice-ui'
import _isEmpty from 'lodash/isEmpty'
import _without from 'lodash/without'
import { type FC, useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { SrmUserRoleCode } from 'src/__generated__/globalTypes'
import type { GetUserQuery } from 'src/entities/User/api/getUser/__generated__/getUser'
import { useSrmUpdateUserMutation } from 'src/features/user'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useConfirmExitModal } from 'src/shared/lib/useConfirmExitModal'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'
import { useUserInfo } from 'src/shared/ui/UserInfoContext'

import { ACTIVE_USER_PARAM_NAME, I18N_ROOT_KEY, ROLES_WITH_CATEGORIES } from '../../config/consts'
import type { UserAsideFormType } from '../../config/types'
import { useRoleOptionsByUserRoleMap } from '../../model/useRoleOptionsByUserRoleMap'
import { ConfirmSaveModal } from '../ConfirmSaveModal/ConfirmSaveModal'
import { UserCategoriesSelect } from '../UserCategoriesSelect'
import { UserChangesTable } from '../UserChangesTable/UserChangesTable'
import { UserRolesSelect } from '../UserRolesSelect'

import styles from './UserAsideContent.scss'

const TABS = ['settings', 'history'] as const

interface UserAsideContentPropsType {
  user: GetUserQuery['srmUser']
  onSave(): void
  onClose(): void
}

export const UserAsideContent: FC<UserAsideContentPropsType> = ({ user, onClose, onSave }) => {
  const { t, I18n } = useI18nProvider(`${I18N_ROOT_KEY}.UserAside`)
  const { t: tUserEntity } = useI18nProvider('entities.User')

  const [updateUser] = useSrmUpdateUserMutation()

  const openConfirmSaveModal = useModal(ConfirmSaveModal)

  const roleOptionsByUserRoleMap = useRoleOptionsByUserRoleMap()

  const currentUser = useUserInfo()
  const isCatDirector = currentUser.roleCode === SrmUserRoleCode.CATEGORY_DIRECTOR

  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('settings')

  const formMethods = useForm<UserAsideFormType>({
    defaultValues: {
      userRole: user.roleCode,
      productCategoriesIds: user.productCategories.map(({ id }) => id),
    },
  })

  const {
    formState: { isDirty, isSubmitSuccessful },
    watch,
    setValue,
  } = formMethods
  const selectedRole = watch('userRole')
  const selectedCategories = watch('productCategoriesIds')

  useConfirmExitModal({
    isRouteWatch: isDirty && !isSubmitSuccessful,
    entityQueryParamName: ACTIVE_USER_PARAM_NAME,
    title: t('confirmCloseModal.title'),
    text: t('confirmCloseModal.text'),
    cancelButtonContent: t('confirmCloseModal.cancel'),
    confirmButtonContent: t('confirmCloseModal.confirm'),
  })

  const sendUpdateUserRequest = useCallback(
    async (formData: UserAsideFormType) => {
      try {
        await updateUser({
          variables: {
            id: user.id,
            userParams: {
              userRole: formData.userRole,
              productCategoriesIds: ROLES_WITH_CATEGORIES.includes(formData.userRole)
                ? formData.productCategoriesIds
                : [],
            },
          },
        })

        onSave()
      } catch {
        toast.error(t('saveError'))
        throw new Error('srmUpdateUser error')
      }
    },
    [onSave, updateUser, user.id, t],
  )

  const handleSubmit = useCallback(
    (formData: UserAsideFormType) => {
      if (formData.userRole !== SrmUserRoleCode.LIMITED_VIEWER) {
        return sendUpdateUserRequest(formData)
      }

      openConfirmSaveModal({
        title: (
          <I18n
            path="confirmSaveModal.title"
            values={{ roleCode: tUserEntity(`UserRoleCodeMap.${formData.userRole}`) }}
          />
        ),
        text: <I18n path="confirmSaveModal.text" />,
        cancelText: t('confirmSaveModal.cancel'),
        confirmText: t('confirmSaveModal.confirm'),
        onCancel: () => setValue('userRole', user.roleCode),
        onConfirm: () => sendUpdateUserRequest(formData),
      })
    },
    [I18n, openConfirmSaveModal, sendUpdateUserRequest, t, user.roleCode, tUserEntity, setValue],
  )

  const isCurrentUserAside = currentUser.id === user.id

  const isRoleEditableByCurrentUser = useMemo(
    () => !!roleOptionsByUserRoleMap[currentUser.roleCode]?.some(({ value }) => value === user.roleCode),
    [user.roleCode, currentUser.roleCode, roleOptionsByUserRoleMap],
  )

  const canEditRoles = useMemo(() => {
    if (isCurrentUserAside) {
      return false
    }

    const currentUserCategoriesIds = currentUser.productCategories.map(({ id }) => id)
    const userCategoriesIds = user.productCategories.map(({ id }) => id)
    const foundExtraCategories = !!_without(userCategoriesIds, ...currentUserCategoriesIds).length

    return isRoleEditableByCurrentUser && !(isCatDirector && foundExtraCategories)
  }, [
    currentUser.productCategories,
    user.productCategories,
    isRoleEditableByCurrentUser,
    isCatDirector,
    isCurrentUserAside,
  ])

  const canEditCategories = useMemo(() => {
    if (isCurrentUserAside) {
      return false
    }
    const isTargetRoleWithCategories = ROLES_WITH_CATEGORIES.includes(selectedRole)

    if (!isTargetRoleWithCategories) {
      return false
    }

    const isCatDirToCatDirChanges = isCatDirector && user.roleCode === SrmUserRoleCode.CATEGORY_DIRECTOR

    return isRoleEditableByCurrentUser || isCatDirToCatDirChanges
  }, [selectedRole, isCatDirector, user.roleCode, isRoleEditableByCurrentUser, isCurrentUserAside])

  const canEdit = canEditRoles || canEditCategories

  const submitDisable = useMemo(() => {
    if (!isDirty && user.roleCode === SrmUserRoleCode.LIMITED_VIEWER) {
      return {
        disabled: true,
        reason: t('categoriesRequired'),
      }
    }

    if (!isDirty || (selectedRole === user.roleCode && !ROLES_WITH_CATEGORIES.includes(selectedRole))) {
      return {
        disabled: true,
        reason: t('noChanges'),
      }
    }

    if (ROLES_WITH_CATEGORIES.includes(selectedRole) && _isEmpty(selectedCategories)) {
      return {
        disabled: true,
        reason: t('categoriesRequired'),
      }
    }

    return {
      disabled: false,
      reason: '',
    }
  }, [isDirty, t, selectedCategories, selectedRole, user.roleCode])

  return (
    <FormProvider<UserAsideFormType> {...formMethods}>
      <AsideContent className={styles.AsideContent}>
        <GappedFlex fluid flexDirection="column" gapSize="large">
          <Flex flexDirection="column">
            <SubBlockItem title={t('email')}>
              <CopyBlock copyText={user.email} copyTooltip={t('copyEmail')}>
                <Text className={styles.EmailText}>{user.email}</Text>
              </CopyBlock>
            </SubBlockItem>
          </Flex>
          <Tabs className={styles.Tabs}>
            {TABS.map((tabName) => (
              <Tab isActive={activeTab === tabName} key={tabName} onClick={() => setActiveTab(tabName)}>
                {t(`${tabName}Tab`)}
              </Tab>
            ))}
          </Tabs>
          {activeTab === 'settings' && (
            <GappedFlex flexDirection="column">
              <UserRolesSelect
                canEdit={canEditRoles}
                options={roleOptionsByUserRoleMap[currentUser.roleCode] ?? []}
                userRoleCode={user.roleCode}
              />
              <UserCategoriesSelect canEdit={canEditCategories} user={user} />
            </GappedFlex>
          )}
          {activeTab === 'history' && <UserChangesTable userId={user.id} />}
        </GappedFlex>
      </AsideContent>
      <AsideFooter>
        {canEdit ? (
          <>
            <Button color="secondary" onClick={onClose}>
              {t('cancel')}
            </Button>
            <Tooltip content={submitDisable.reason} placement="top-end">
              <Button disabled={submitDisable.disabled} onClick={formMethods.handleSubmit(handleSubmit)}>
                {t('save')}
              </Button>
            </Tooltip>
          </>
        ) : (
          <Button onClick={onClose}>{t('close')}</Button>
        )}
      </AsideFooter>
    </FormProvider>
  )
}
