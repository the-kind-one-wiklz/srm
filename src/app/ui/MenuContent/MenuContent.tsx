import { GappedFlex, MainMenuLink } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as ExternalLinkIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/page-link_default.svg'
import type { FC } from 'react'

import { APP_ENVS } from 'src/shared/config/envs'
import { useI18nProvider } from 'src/shared/lib/i18n'

import styles from './MenuContent.scss'

export const MenuContent: FC = () => {
  const { I18n } = useI18nProvider('app')

  const ASSORTMENT_MANAGEMENT_DOCS_URL = APP_ENVS.assortmentManagementDocsUrl ?? '#'

  return (
    <div className={styles.MenuFooterWrapper}>
      <MainMenuLink
        isExternal
        title={
          <GappedFlex alignItems="center" gapSize="small">
            <ExternalLinkIcon />
            <I18n path="assortmentManagementDocs" />
          </GappedFlex>
        }
        to={ASSORTMENT_MANAGEMENT_DOCS_URL}
      />
    </div>
  )
}
