import { EmptyState, GappedFlex, LinkButton, SearchInput, Tab, Tabs } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo, useState } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import type { DistributionCenterType } from 'src/shared/model/useDistributionCentersMap'

import { transformDistributionCenterCityId } from '../../lib/transformDistributionCenterCityId'
import { DcCitiesTree } from '../DcCitiesTree'
import { DcTransitCitiesTree } from '../DcTransitCitiesTree'
import type { GeoValueType } from '../GeoFormField'

import styles from './GeoSelectCities.scss'

const TABS = ['direct', 'transit'] as const
type TabType = (typeof TABS)[number]

interface GeoSelectCitiesPropsType {
  value: GeoValueType
  readonly?: boolean
  distributionCenters?: {
    direct: DistributionCenterType[]
    transit: Record<string, DistributionCenterType[]>
  }
  isMpsh?: boolean
  onChange?(value: GeoValueType): void
}

export const GeoSelectCities: FC<GeoSelectCitiesPropsType> = ({
  value,
  readonly,
  distributionCenters,
  isMpsh,
  onChange,
}) => {
  const { t, I18n } = useI18nProvider('entities.PriceList.GeoSelectCities')
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState<TabType>('direct')

  const countMap = useMemo(
    () =>
      value.distributionCenters.reduce<Record<TabType, number>>(
        (acc, val) => {
          const { transitByDcCityId } = transformDistributionCenterCityId.output(val)
          if (transitByDcCityId) {
            acc.transit++
          } else {
            acc.direct++
          }
          return acc
        },
        { direct: 0, transit: 0 },
      ),
    [value.distributionCenters],
  )

  const renderEmptyState = useCallback(() => {
    const isTransitTab = tab === 'transit'
    const description = search ? t(`emptyState.searchNoResults.description.${tab}`) : undefined
    const title = search ? t('emptyState.searchNoResults.title') : t(`emptyState.noDataTitle.${tab}`)

    return (
      <EmptyState
        button={
          readonly ? (
            <LinkButton className={styles.LinkButton} onClick={() => setTab(isTransitTab ? 'direct' : 'transit')}>
              {t(`emptyState.button.${tab}`)}
            </LinkButton>
          ) : undefined
        }
        description={description}
        title={title}
      />
    )
  }, [readonly, search, t, tab])

  return (
    <GappedFlex className="height_100 over_scroll" flexDirection="column">
      <Tabs>
        {TABS.map((item) => (
          <Tab isActive={tab === item} key={item} onClick={() => setTab(item)}>
            <I18n
              components={{ Counter: <span className="text-block_color_gray-light wrapL_8" /> }}
              path={`tabs.${item}`}
              values={{ count: countMap[item] }}
            />
          </Tab>
        ))}
      </Tabs>
      <SearchInput isMinLengthIgnored placeholder={t('searchPlaceholder')} value={search} onChange={setSearch} />
      {tab === 'direct' && (
        <DcCitiesTree
          className={styles.Tree}
          distributionCenters={distributionCenters?.direct}
          isMpsh={isMpsh}
          readonly={readonly}
          renderEmptyState={renderEmptyState}
          search={search}
          value={value}
          onChange={onChange}
        />
      )}
      {tab === 'transit' && (
        <DcTransitCitiesTree
          className={styles.Tree}
          distributionCenters={distributionCenters?.transit}
          isMpsh={isMpsh}
          readonly={readonly}
          renderEmptyState={renderEmptyState}
          search={search}
          value={value}
          onChange={onChange}
        />
      )}
    </GappedFlex>
  )
}
