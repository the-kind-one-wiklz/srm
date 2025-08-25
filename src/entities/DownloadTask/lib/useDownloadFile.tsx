import { toast } from '@ecom-web/react-backoffice-ui'
import { useCallback } from 'react'

import { downloadFile } from 'src/shared/lib/downloadFile'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ToastWithLink } from 'src/shared/ui/ToastWithLink'

import { I18N_ROOT_KEY } from '../config/consts'

type DownloadHandlerType = (url: string) => void

type UseDownloadFileType = () => DownloadHandlerType

export const useDownloadFile: UseDownloadFileType = () => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.useDownloadFile`)

  const onDownload: DownloadHandlerType = useCallback(
    (url) => {
      try {
        downloadFile(url)

        toast.success(
          <ToastWithLink linkText={t('download')} mainText={t('finished')} onLinkClick={() => downloadFile(url)} />,
        )
      } catch {
        toast.error(t('failed'))
      }
    },
    [t],
  )

  return onDownload
}
