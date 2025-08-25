import { Flex, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { type FC, type ReactNode, useCallback } from 'react'

import {
  type SrmUserProductCategoryChange,
  type SrmUserRoleChange,
  SrmUserRoleCode,
  type SrmUserStatusChange,
  SrmUserStatusCode,
} from 'src/__generated__/globalTypes'
import type { SrmUserChangesQuery } from 'src/entities/User/api/getUserChanges/__generated__/getUserChanges'
import { ReactComponent as InfoIcon } from 'src/shared/icons/info.svg'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY, ROLES_WITH_CATEGORIES } from '../../config/consts'

import styles from './ChangeTypeCell.scss'

type UserChange = SrmUserChangesQuery['srmUserChanges'][number]['userChanges'][number]

const isUserProductCategoryChangeType = (userChange: UserChange): userChange is SrmUserProductCategoryChange =>
  Object.hasOwn(userChange, 'typeCode')

const isUserRoleChangeType = (userChange: UserChange): userChange is SrmUserRoleChange =>
  Object.hasOwn(userChange, 'roleCode')

const isUserStatusChangeType = (userChange: UserChange): userChange is SrmUserStatusChange =>
  Object.hasOwn(userChange, 'statusCode')

interface ChangeTypeCellPropsType {
  userChanges: UserChange[]
  isLastChangesGroup: boolean
}

export const ChangeTypeCell: FC<ChangeTypeCellPropsType> = ({ userChanges, isLastChangesGroup }) => {
  const { t, I18n } = useI18nProvider(`${I18N_ROOT_KEY}.UserAside.history`)
  const { t: tUserEntity } = useI18nProvider('entities.User')

  const renderTooltip = useCallback(
    (text: ReactNode) => (
      <Tooltip content={<Text className={styles.TooltipText}>{text}</Text>} placement="top">
        <InfoIcon className={styles.InfoIcon} />
      </Tooltip>
    ),
    [],
  )

  const statusChange = userChanges.find(isUserStatusChangeType)

  if (statusChange) {
    return (
      <Flex alignItems="center" className={styles.ChangeTypeCell} justifyContent="space-between">
        <Text>{t(`statusChange.${statusChange.statusCode}`)}</Text>
        {isLastChangesGroup &&
          statusChange.statusCode === SrmUserStatusCode.ACTIVE &&
          renderTooltip(tUserEntity(`UserRoleCodeMap.${SrmUserRoleCode.LIMITED_VIEWER}`))}
      </Flex>
    )
  }

  const roleChange = userChanges.find(isUserRoleChangeType)
  const categoryChanges =
    roleChange?.roleCode && !ROLES_WITH_CATEGORIES.includes(roleChange.roleCode)
      ? []
      : userChanges.filter(isUserProductCategoryChangeType)

  let changeType = ''
  let infoIconText: string | ReactNode = ''

  if (categoryChanges.length) {
    changeType = t('category')
    infoIconText = categoryChanges.map((cat) => cat.productCategory.name).join(', ')
  }

  if (roleChange) {
    changeType = t('role')
    infoIconText = tUserEntity(`UserRoleCodeMap.${roleChange.roleCode}`)
  }

  if (categoryChanges.length && roleChange) {
    changeType = t('roleAndCategory')
    infoIconText = (
      <I18n
        path="infoIconText.roleAndCategories"
        values={{
          role: tUserEntity(`UserRoleCodeMap.${roleChange.roleCode}`),
          categories: categoryChanges.map((cat) => cat.productCategory.name).join(', '),
        }}
      />
    )
  }

  return (
    <Flex className={styles.ChangeTypeCell} flexDirection="column">
      <Flex alignItems="center" justifyContent="space-between">
        <Text>{t('updated')}</Text>
        {renderTooltip(infoIconText)}
      </Flex>
      <Text color="gray">{changeType}</Text>
    </Flex>
  )
}
