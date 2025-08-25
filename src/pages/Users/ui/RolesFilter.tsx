import { checkIfSubstringInString } from '@ecom-web/libs'
import { Select } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo, useState } from 'react'

import { SrmUserRoleCode } from 'src/__generated__/globalTypes'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'

const roles: SrmUserRoleCode[] = [
  SrmUserRoleCode.LIMITED_VIEWER,
  SrmUserRoleCode.VIEWER,
  SrmUserRoleCode.CATEGORY_MANAGER,
  SrmUserRoleCode.CATEGORY_DIRECTOR,
  SrmUserRoleCode.OPERATIONAL_CONTROLLING,
  SrmUserRoleCode.SUPPORT,
  SrmUserRoleCode.SUPERVISOR,
]

interface RolesFilterPropsType {
  name: string
  value?: SrmUserRoleCode[]
  onChange(name: string, value: SrmUserRoleCode[]): void
}

export const RolesFilter: FC<RolesFilterPropsType> = ({ name, value, onChange }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UsersFilter`)
  const { t: tUserRoleCodeMap } = useI18nProvider('entities.User.UserRoleCodeMap')
  const [searchQuery, setSearchQuery] = useState<string | undefined>()

  const options = useMemo(
    () =>
      roles.map((role) => ({
        label: tUserRoleCodeMap(role),
        value: role,
      })),

    [tUserRoleCodeMap],
  )

  const filteredOptions = useMemo(() => {
    if (!searchQuery) {
      return options
    }

    return options.filter((role) => checkIfSubstringInString(role.label, searchQuery))
  }, [options, searchQuery])

  const handleChange = useCallback(
    (value: SrmUserRoleCode[]) => {
      onChange(name, value)
    },
    [onChange, name],
  )

  return (
    <Select<string>
      multiselectable
      searchable
      options={filteredOptions}
      placeholder={t('roles')}
      value={value}
      onChange={handleChange}
      onSearch={setSearchQuery}
    />
  )
}
