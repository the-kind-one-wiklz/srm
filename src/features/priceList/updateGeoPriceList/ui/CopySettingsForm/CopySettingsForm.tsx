import { Button, FormFlex, GappedFlex, InputFormField, Tooltip, UiForm } from '@ecom-web/react-backoffice-ui'
import { ReactComponent as CheckIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/check_default.svg'
import { ReactComponent as CloseIcon } from '@ecom-web/react-backoffice-ui/markup/src/images/action-buttons/close_default.svg'
import { type FC, useCallback } from 'react'
import { FormProvider, type SubmitHandler, useForm } from 'react-hook-form'
import { useEffectOnce } from 'react-use'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_COPY_PASTE_KEY } from '../../config/consts'

import styles from './CopySettingsForm.scss'

interface FormDataType {
  name: string
}

interface CopySettingsFormPropsType {
  onSubmit(params: { name: string }): void
  onClose(): void
}

export const CopySettingsForm: FC<CopySettingsFormPropsType> = ({ onClose, onSubmit }) => {
  const { t } = useI18nProvider(I18N_COPY_PASTE_KEY)
  const formMethods = useForm<FormDataType>()
  const { handleSubmit, reset, setFocus } = formMethods

  useEffectOnce(() => {
    setFocus('name')
  })

  const handleSubmitForm = useCallback<SubmitHandler<FormDataType>>(
    ({ name }) => {
      onClose()
      onSubmit({ name })
      reset()
    },
    [reset, onClose, onSubmit],
  )

  const handleCancelForm = useCallback(() => {
    onClose()
    reset()
  }, [onClose, reset])

  return (
    <FormProvider<FormDataType> {...formMethods}>
      <UiForm className={styles.CopySettingsForm} onSubmit={handleSubmit(handleSubmitForm)}>
        <FormFlex>
          <InputFormField className={styles.InputName} label={t('nameLabel')} name="name" />
          <GappedFlex className={styles.ButtonsContainer}>
            <Tooltip content={t('submitTooltip')} placement="top">
              <Button color="ghost" iconComponent={<CheckIcon />} size="small" type="submit" />
            </Tooltip>
            <Tooltip content={t('cancelTooltip')} placement="top">
              <Button color="ghost" iconComponent={<CloseIcon />} size="small" onClick={handleCancelForm} />
            </Tooltip>
          </GappedFlex>
        </FormFlex>
      </UiForm>
    </FormProvider>
  )
}
