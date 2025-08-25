import { Checkbox, type CheckboxPropsType } from '@ecom-web/react-backoffice-ui'
import classNames from 'classnames'
import type { FC } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import styles from './SelectAllCheckbox.scss'

export const SelectAllCheckbox: FC<CheckboxPropsType> = (props) => {
  const { t } = useI18nProvider('entities.PriceList.SelectAllCheckbox')

  return (
    <div className={classNames('list-item list-item_with-actions list-item_rounded', styles.SelectAllCheckbox)}>
      <div className="list-item__text">
        <div className="list-item__composite-info list-item__composite-info_small-space">
          <div className="list-item__maintext">{t('text')}</div>
        </div>
      </div>
      <div>
        <Checkbox size="small" {...props} />
      </div>
    </div>
  )
}
