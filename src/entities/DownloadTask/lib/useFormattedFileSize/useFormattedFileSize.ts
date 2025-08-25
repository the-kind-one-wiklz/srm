import { isDefined } from '@ecom-web/react-backoffice-ui'
import { useCallback } from 'react'

import { i18nInstance, useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../config/consts'

const KB_BYTE_SIZE = 1024
const MB_BYTE_SIZE = 1048576

type UseFormattedFileSizeType = () => (size?: number | null) => string | null

export const useFormattedFileSize: UseFormattedFileSizeType = () => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.useFormattedFileSize`)

  const getFileSize = useCallback(
    (fileSize: number, roundSize: number) =>
      parseFloat((fileSize / roundSize).toFixed(1)).toLocaleString(i18nInstance.language),
    [],
  )

  return useCallback(
    (size) => {
      if (!isDefined(size)) {
        return null
      }

      if (size <= KB_BYTE_SIZE) {
        return t('KB', { size: size === 0 ? 0 : 1 })
      }

      if (size < MB_BYTE_SIZE) {
        return t('KB', { size: getFileSize(size, KB_BYTE_SIZE) })
      }

      return t('MB', { size: getFileSize(size, MB_BYTE_SIZE) })
    },
    [t, getFileSize],
  )
}
