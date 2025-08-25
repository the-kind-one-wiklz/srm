import {
  Button,
  Flex,
  GappedFlex,
  Loader,
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Radio,
  Text,
} from '@ecom-web/react-backoffice-ui'
import { type ChangeEventHandler, type FC, useCallback, useMemo, useState } from 'react'

import type { DownloadTaskFragment } from 'src/entities/DownloadTask'
import { APP_ENVS } from 'src/shared/config/envs'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { Link } from 'src/shared/ui/Link/Link'

import { I18N_ROOT_KEY } from '../../config/consts'
import type { FiltersType } from '../../config/types'
import { useExportPriceListsRequest } from '../../lib/useExportPriceListsRequest'

import styles from './ExportModal.scss'

const EXPORT_TYPES = ['compact', 'position_changes'] as const
type ExportType = (typeof EXPORT_TYPES)[number]

const EXAMPLE_URLS_MAP: Record<ExportType, string> = {
  compact: APP_ENVS.priceListCompactExportExampleUrl ?? '',
  position_changes: APP_ENVS.priceListPositionChangesExportExampleUrl ?? '',
}

interface ExportModalPropsType {
  filters: FiltersType
  onSuccess?(downloadTask: DownloadTaskFragment): void
  onError?(params?: { onRetry?(): Promise<void> }): void
  onClose(): void
}

export const ExportModal: FC<ExportModalPropsType> = ({ filters, onClose, onError, onSuccess }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.ExportModal`)
  const [type, setType] = useState<ExportType>('compact')
  const { exportPriceLists } = useExportPriceListsRequest()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = useCallback(async () => {
    const startExport = async () => {
      try {
        const downloadTask = await exportPriceLists(filters, type === 'compact')

        if (downloadTask) {
          onSuccess?.(downloadTask)
        }
      } catch {
        onError?.({
          onRetry: startExport,
        })
      }
    }

    setIsLoading(true)
    await startExport()
    setIsLoading(false)
    onClose()
  }, [exportPriceLists, filters, onClose, onError, onSuccess, type])

  const radios = useMemo(
    () =>
      EXPORT_TYPES.map((item) => ({
        value: item,
        label: t(`${item}.label`),
        checked: type === item,
      })),
    [t, type],
  )

  const handleChangeType: ChangeEventHandler<HTMLInputElement> = useCallback((event) => {
    setType(event.target.value as ExportType)
  }, [])

  return (
    <Modal isVisible onClose={onClose}>
      <ModalHeader>
        <ModalTitle>{t('title')}</ModalTitle>
      </ModalHeader>
      <ModalContent>
        <GappedFlex flexDirection="column">
          <Text>{t('subHeader')}</Text>
          <Flex className={styles.Group} flexDirection="column">
            {radios.map((item) => (
              <GappedFlex flexDirection="column" gapSize="small" key={item.value}>
                <Radio name="type" onChange={handleChangeType} {...item}>
                  {item.label}
                </Radio>

                <GappedFlex
                  alignItems="flex-start"
                  className={styles.ItemDescription}
                  flexDirection="column"
                  gapSize="small"
                >
                  <Text color="gray" size="p2">
                    {t(`${item.value}.description`)}
                  </Text>
                  <Link className="text-block_size_p2" to={EXAMPLE_URLS_MAP[item.value]}>
                    {t('exampleLink')}
                  </Link>
                </GappedFlex>
              </GappedFlex>
            ))}
          </Flex>
          {isLoading && <Loader />}
        </GappedFlex>
      </ModalContent>
      <ModalFooter>
        <Button color="secondary" onClick={onClose}>
          {t('cancelButton')}
        </Button>
        <Button disabled={isLoading} onClick={handleSubmit}>
          {t('submitButton')}
        </Button>
      </ModalFooter>
    </Modal>
  )
}
