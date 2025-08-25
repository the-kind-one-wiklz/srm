import type { Nullable } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../config/consts'

import { AttributesFormFields } from './AttributesFormFields'
import { Step } from './Step'

interface AttributesStepPropsType {
  contractEndDate: Nullable<string>
}

export const AttributesStep: FC<AttributesStepPropsType> = ({ contractEndDate }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.AttributesStep`)

  return (
    <Step description={t('description')} number={2} title={t('title')}>
      <AttributesFormFields contractEndDate={contractEndDate} />
    </Step>
  )
}
