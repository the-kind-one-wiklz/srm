import { GappedFlex } from '@ecom-web/react-backoffice-ui'
import classNames from 'classnames'
import type { FC } from 'react'

import { SrmPriceListSource, SrmPriceListType } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ArrayCell } from 'src/shared/ui/ArrayCell/ArrayCell'
import { SubBlock } from 'src/shared/ui/SubBlock/SubBlock'
import { SubBlockItem } from 'src/shared/ui/SubBlockItem/SubBlockItem'

import { I18N_ROOT_KEY } from '../../config/consts'
import { GeoBlock } from '../GeoBlock/GeoBlock'
import { HistoryTable } from '../HistoryTable/HistoryTable'

import styles from './PriceListInfo.scss'

interface PriceListInfoPropsType {
  priceList: PriceListFragment
  className?: string
  onGeoClick(): void
}

export const PriceListInfo: FC<PriceListInfoPropsType> = ({ priceList, className, onGeoClick }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  const { docCreatedAt, productCategories, source, statusHistory, type } = priceList

  return (
    <GappedFlex className={classNames(styles.PriceListInfo, className)} flexDirection="column">
      <SubBlock title={t('commonInfo.title')}>
        <SubBlockItem title={t('commonInfo.categories')}>
          {productCategories && productCategories.length > 0 && (
            <ArrayCell items={productCategories.map(({ name }) => name)} />
          )}
        </SubBlockItem>
      </SubBlock>

      <GeoBlock priceList={priceList} onGeoClick={onGeoClick} />

      {statusHistory.length > 0 && (
        <SubBlock title={t('history.title')}>
          <HistoryTable
            docCreatedAt={docCreatedAt}
            history={statusHistory}
            isMpsh={source === SrmPriceListSource.MPSH}
            isPromoImport={type === SrmPriceListType.PROMO_IMPORT}
          />
        </SubBlock>
      )}
    </GappedFlex>
  )
}
