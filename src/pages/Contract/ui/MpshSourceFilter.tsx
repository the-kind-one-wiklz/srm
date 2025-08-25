import { Checkbox, Tooltip } from '@ecom-web/react-backoffice-ui'
import { type ChangeEventHandler, type FC, useCallback } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'

interface MpshSourceFilterPropsType {
  name: string
  value?: boolean
  onChange(name: string, value: boolean): void
}

export const MpshSourceFilter: FC<MpshSourceFilterPropsType> = ({ name, value, onChange }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.MpshSourceFilter`)

  const handleChange: ChangeEventHandler<HTMLInputElement> = useCallback(
    (event) => {
      onChange(name, event.target.checked)
    },
    [name, onChange],
  )

  return (
    <Tooltip content={t('tooltip')} placement="top">
      <div>
        <Checkbox checked={Boolean(value)} onChange={handleChange}>
          {t('label')}
        </Checkbox>
      </div>
    </Tooltip>
  )
}
