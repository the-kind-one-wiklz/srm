import { GappedFlex, SelectFormField, type SelectOptionDefaultType, Text } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'
import { useFormContext } from 'react-hook-form'

import { type SrmUpdateUserInput, SrmUserRoleCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

import { I18N_ROOT_KEY } from '../config/consts'

type AssignableRolesType =
  | SrmUserRoleCode.VIEWER
  | SrmUserRoleCode.CATEGORY_MANAGER
  | SrmUserRoleCode.LIMITED_VIEWER
  | SrmUserRoleCode.OPERATIONAL_CONTROLLING
  | SrmUserRoleCode.CATEGORY_DIRECTOR

const isAssignableRole = (role: SrmUserRoleCode): role is AssignableRolesType => {
  return [
    SrmUserRoleCode.VIEWER,
    SrmUserRoleCode.CATEGORY_MANAGER,
    SrmUserRoleCode.LIMITED_VIEWER,
    SrmUserRoleCode.OPERATIONAL_CONTROLLING,
    SrmUserRoleCode.CATEGORY_DIRECTOR,
  ].includes(role)
}

interface UserRolesSelectPropsType {
  userRoleCode: SrmUserRoleCode
  canEdit: boolean
  options: SelectOptionDefaultType<SrmUserRoleCode>[]
}

export const UserRolesSelect: FC<UserRolesSelectPropsType> = ({ userRoleCode, canEdit, options }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UserAside`)
  const { t: tUserEntity } = useI18nProvider('entities.User')

  const { watch } = useFormContext<SrmUpdateUserInput>()
  const selectedRole = watch('userRole')

  return canEdit ? (
    <GappedFlex flexDirection="column" gapSize="small">
      <SelectFormField<SrmUserRoleCode> clearable={false} label={t('role')} name="userRole" options={options} />
      {isAssignableRole(selectedRole) && (
        <Text color="gray" size="p2">
          {t(`roleDescription.${selectedRole}`)}
        </Text>
      )}
    </GappedFlex>
  ) : (
    <SubBlockItem title={t('role')}>{tUserEntity(`UserRoleCodeMap.${userRoleCode}`)}</SubBlockItem>
  )
}
