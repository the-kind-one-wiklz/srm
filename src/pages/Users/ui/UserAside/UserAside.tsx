import { Aside, AsideHeader, EllipsisTooltip, Flex, Loader, NotFound, toast } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'

import { UserStatusBadge } from 'src/entities/User'
import { useGetUserQuery } from 'src/entities/User/api/getUser/__generated__/getUser'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'
import { UserAsideContent } from '../UserAsideContent/UserAsideContent'

import styles from './UserAside.scss'

interface UserAsidePropsType {
  userId: string
  onClose(): void
}

export const UserAside: FC<UserAsidePropsType> = ({ userId, onClose }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.UserAside`)

  const { data, loading, refetch } = useGetUserQuery({
    variables: {
      id: userId,
    },
    fetchPolicy: 'network-only',
  })

  const handleSave = useCallback(async () => {
    await refetch()

    toast.success(t('saveSuccess'))

    onClose()
  }, [onClose, refetch, t])

  if (loading) {
    return (
      <Aside viewport="medium" onClose={onClose}>
        <Loader />
      </Aside>
    )
  }

  if (!data?.srmUser) {
    return (
      <Aside viewport="medium" onClose={onClose}>
        <NotFound />
      </Aside>
    )
  }

  const { firstName, lastName, middleName, statusCode } = data.srmUser

  return (
    <Aside viewport="medium" onClose={onClose}>
      <AsideHeader className={styles.Header}>
        <Flex alignItems="center" justifyContent="space-between">
          <div className={styles.Title}>
            <EllipsisTooltip>{`${lastName} ${firstName} ${middleName ?? ''}`.trim()}</EllipsisTooltip>
          </div>
          <UserStatusBadge status={statusCode} />
        </Flex>
      </AsideHeader>
      <UserAsideContent user={data.srmUser} onClose={onClose} onSave={handleSave} />
    </Aside>
  )
}
