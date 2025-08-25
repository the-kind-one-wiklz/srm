import { EMPTY_SYMBOL, EllipsisTooltip, Flex, GappedFlex, type NonEmptyArray } from '@ecom-web/react-backoffice-ui'
import type { Dictionary } from 'lodash'
import _groupBy from 'lodash/groupBy'
import _uniq from 'lodash/uniq'
import { type FC, useMemo } from 'react'

import type { PriceListFragment } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'
import { useDistributionCentersMap } from 'src/shared/model/useDistributionCentersMap'
import { MoreIcon } from 'src/shared/ui/MoreIcon/MoreIcon'

type DistributionCenterType = PriceListFragment['priceListsGeo']['distributionCenters'][number]

interface DcCitiesCellPropsType {
  distributionCenters: DistributionCenterType[]
}

export const DcCitiesCell: FC<DcCitiesCellPropsType> = ({ distributionCenters }) => {
  const { t } = useI18nProvider('widgets.PriceListsTable.DcCitiesCell')
  const { cityMap, isLoading: isCitiesLoading } = useDarkstoreCitiesMap()
  const { directDcGroupedByCityMap, isLoading: isDcLoading } = useDistributionCentersMap()

  const groupedByDcCity = useMemo(
    () => _groupBy(distributionCenters, ({ dc }) => dc.dcCity.id) as Dictionary<NonEmptyArray<DistributionCenterType>>,
    [distributionCenters],
  )

  const totalDcCitiesCount = Object.keys(directDcGroupedByCityMap ?? {}).length
  const dcCitiesCount = Object.keys(groupedByDcCity).length

  const { directDcCities, transitDcCities } = useMemo(() => {
    let directDcCities: string[] = []
    let transitDcCities: string[] = []

    Object.values(groupedByDcCity).forEach((value) => {
      const { dc, transitByDc } = value[0]
      if (transitByDc) {
        transitDcCities = _uniq([...transitDcCities, transitByDc.dcCity.id])
      } else {
        directDcCities = _uniq([...directDcCities, dc.dcCity.id])
      }
    })

    return {
      directDcCities,
      transitDcCities,
    }
  }, [groupedByDcCity])

  const isAllDirectDcCitiesSelected = directDcCities.length === totalDcCitiesCount

  const items = useMemo(
    () =>
      Object.entries(groupedByDcCity)
        .map(([cityId, dcItems]) => {
          const { transitByDc } = dcItems[0]

          const dcCity = cityMap?.[cityId]?.name ?? ''

          if (transitByDc) {
            return t('itemWithTransit', {
              dcCity,
              transitDcCity: cityMap?.[transitByDc.dcCity.id]?.name ?? '',
            })
          }

          return t('item', { dcCity })
        })
        .sort(),
    [cityMap, groupedByDcCity, t],
  )

  const displayValue = useMemo(() => {
    if (!dcCitiesCount) {
      return ''
    }

    const parts: string[] = []

    if (dcCitiesCount > 1) {
      const dcCities = isAllDirectDcCitiesSelected ? t('all') : dcCitiesCount

      parts.push(t('dcCity', { value: dcCities }))
    } else {
      const cityId = Object.keys(groupedByDcCity)[0] ?? ''
      const cityName = cityMap?.[cityId]?.name ?? ''

      parts.push(t('dcCity', { value: cityName }))
    }

    if (transitDcCities.length) {
      parts.push(
        t(transitDcCities.length > 1 ? 'transitMultiple' : 'transit', {
          value:
            transitDcCities.length > 1 ? transitDcCities.length : (cityMap?.[transitDcCities[0] ?? '']?.name ?? ''),
        }),
      )
    }

    return parts.join(', ')
  }, [cityMap, dcCitiesCount, groupedByDcCity, isAllDirectDcCitiesSelected, t, transitDcCities])

  if (isDcLoading || isCitiesLoading) {
    return null
  }

  if (!items.length) {
    return <>{EMPTY_SYMBOL}</>
  }

  return (
    <GappedFlex alignItems="center" className="over_hide" gapSize="small">
      <div className="flex_1 over_hide">
        <EllipsisTooltip placement="top">{displayValue}</EllipsisTooltip>
      </div>

      {items.length > 1 && (
        <Flex>
          <MoreIcon displaysCount={false} items={items} />
        </Flex>
      )}
    </GappedFlex>
  )
}
