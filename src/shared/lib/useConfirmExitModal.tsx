import { type ConfirmModalPropsType, Text, useConfirmModal } from '@ecom-web/react-backoffice-ui'
import _noop from 'lodash/noop'
import { useCallback, useEffect, useRef } from 'react'
import { type BlockerFunction, useBlocker } from 'react-router-dom'

import { useI18nProvider } from './i18n'

interface UseConfirmExitModalParamsType
  extends Partial<Pick<ConfirmModalPropsType, 'title' | 'text' | 'cancelButtonContent' | 'confirmButtonContent'>> {
  isRouteWatch: boolean
  entityQueryParamName?: string
}
type UseConfirmExitModalType = (params: UseConfirmExitModalParamsType) => void

export const useConfirmExitModal: UseConfirmExitModalType = ({
  isRouteWatch,
  entityQueryParamName,
  title,
  text,
  cancelButtonContent,
  confirmButtonContent,
}) => {
  const { t } = useI18nProvider('shared.lib.useConfirmExitModal')
  const isRouteWatchRef = useRef(isRouteWatch)

  useEffect(() => {
    isRouteWatchRef.current = isRouteWatch
  }, [isRouteWatch])

  const openModal = useConfirmModal({
    title: title ?? t('title'),
    text: <Text>{text ?? t('text')}</Text>,
    cancelButtonContent: cancelButtonContent ?? t('buttonCancel'),
    confirmButtonContent: confirmButtonContent ?? t('buttonConfirm'),
    onConfirm: _noop,
  })

  const blocker = useBlocker(
    useCallback<BlockerFunction>(
      ({ currentLocation, nextLocation }) => {
        if (!isRouteWatchRef.current) {
          return false
        }

        const currentSearchParams = new URLSearchParams(currentLocation.search)
        const nextSearchParams = new URLSearchParams(nextLocation.search)

        return (
          currentLocation.pathname !== nextLocation.pathname ||
          (!!entityQueryParamName &&
            currentSearchParams.get(entityQueryParamName) !== nextSearchParams.get(entityQueryParamName))
        )
      },
      [entityQueryParamName],
    ),
  )

  useEffect(() => {
    if (blocker.state !== 'blocked') {
      return
    }

    openModal({
      onConfirm: () => {
        blocker.proceed()
      },
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blocker])
}
