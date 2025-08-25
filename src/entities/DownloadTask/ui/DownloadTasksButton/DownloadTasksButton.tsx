import { Button, Loader } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as CheckIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/check_default.svg'
import { ReactComponent as FailIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/ico_danger_triangle.svg'
import { useMemo } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'
import { useDownloadTasksContext } from '../../model/useDownloadTasksContext'

import styles from './DownloadTasksButton.scss'

export const DownloadTasksButton = () => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const { status, openModal } = useDownloadTasksContext()

  const iconComponent = useMemo(() => {
    switch (status) {
      case 'fail':
        return <FailIcon />
      case 'success':
        return <CheckIcon />
      case 'loading':
        return (
          <div className={styles.LoaderContainer}>
            <Loader size="small" />
          </div>
        )
    }
  }, [status])

  return (
    <Button color="secondary" iconComponent={iconComponent} iconIsFilled={status === 'fail'} onClick={openModal}>
      {t('button')}
    </Button>
  )
}
