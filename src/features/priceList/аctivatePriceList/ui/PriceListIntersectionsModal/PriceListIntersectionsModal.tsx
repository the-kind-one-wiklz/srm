import {
  Button,
  EllipsisTooltip,
  Flex,
  GappedFlex,
  Loader,
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Text,
  useInfiniteScroll,
} from '@ecom-web/react-backoffice-ui'
import type { UsePaginationQueryPropsType } from '@ecom-web/react-gql'
import { type FC, useCallback } from 'react'
import type { To } from 'react-router-dom'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { Link } from 'src/shared/ui/Link/Link'

import { I18N_ROOT_KEY } from '../../config/consts'
import { useGetPriceListIntersectionsPaginationQuery } from '../../model/useGetPriceListIntersectionsPaginationQuery'

import styles from './PriceListIntersectionsModal.scss'

export type GeneratePriceListLinkType = (params: { id: string; contractId: string }) => To

interface PriceListIntersectionsModalPropsType {
  id: string
  contractId: string
  name: string
  fetchPolicy?: UsePaginationQueryPropsType<unknown, object>['fetchPolicy']
  generatePriceListLink: GeneratePriceListLinkType
  onClose(): void
}

export const PriceListIntersectionsModal: FC<PriceListIntersectionsModalPropsType> = ({
  id,
  contractId,
  name,
  fetchPolicy = 'cache-first',
  generatePriceListLink,
  onClose,
}) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.PriceListIntersectionsModal`)
  const { data, totalCount, loading, isFetchingNextPage, fetchMore, hasNextPage } =
    useGetPriceListIntersectionsPaginationQuery({
      variables: {
        priceListId: id,
      },
      fetchPolicy,
    })
  const hasMoreDataStatusProvider = useCallback(() => hasNextPage, [hasNextPage])

  const { handleScroll } = useInfiniteScroll({
    onLoadMoreData: fetchMore,
    hasMoreDataStatusProvider,
    threshold: 10,
  })

  return (
    <Modal isVisible className={styles.PriceListIntersectionsModal} onClose={onClose}>
      <ModalHeader>
        <Text size="h2">{t('title')}</Text>
        <Flex alignItems="center" className="text-block_size_h2">
          «<EllipsisTooltip>{name}</EllipsisTooltip>»
        </Flex>
      </ModalHeader>
      <ModalContent className={styles.Content}>
        {data.length > 0 && (
          <GappedFlex className="over_scroll_y" flexDirection="column" onScroll={handleScroll}>
            <Text>{t('description', { count: totalCount })}</Text>
            <GappedFlex flexDirection="column" gapSize="small">
              <Text>{t('currentPriceList')}</Text>
              <Link to={generatePriceListLink({ id, contractId })}>{name}</Link>
            </GappedFlex>
            <GappedFlex flexDirection="column" gapSize="small">
              <Text>{t('activePriceLists')}</Text>
              {data.length === 1 && data[0] ? (
                <Link to={generatePriceListLink({ id: data[0].priceList.id, contractId: data[0].contractId })}>
                  {data[0].priceList.name}
                </Link>
              ) : (
                <GappedFlex alignItems="flex-start" flexDirection="column">
                  {data.map(({ contractId, priceList }, index) => (
                    <GappedFlex fluid gapSize="xsmall" key={priceList.id}>
                      <Text>{index + 1}.</Text>
                      <Link to={generatePriceListLink({ id: priceList.id, contractId })}>{priceList.name}</Link>
                    </GappedFlex>
                  ))}
                </GappedFlex>
              )}
            </GappedFlex>
          </GappedFlex>
        )}
        {(loading || isFetchingNextPage || !data.length) && <Loader />}
      </ModalContent>
      <ModalFooter>
        <Button onClick={onClose}>{t('button')}</Button>
      </ModalFooter>
    </Modal>
  )
}
