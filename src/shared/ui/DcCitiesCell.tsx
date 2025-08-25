import { EMPTY_SYMBOL } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { useGetDcCityName } from '../lib/getDcCityName'
import { useI18nProvider } from '../lib/i18n'
import { useDistributionCentersMap } from '../model/useDistributionCentersMap'

import { ArrayCell } from './ArrayCell/ArrayCell'

interface DcCitiesCellPropsType {
  directCities: string[]
  transitCities: string[]
}

export const DcCitiesCell: FC<DcCitiesCellPropsType> = ({ directCities, transitCities }) => {
  const { I18n } = useI18nProvider('shared.ui.DcCitiesCell')
  const { directDcGroupedByCityMap, isLoading } = useDistributionCentersMap()
  const getDcCityName = useGetDcCityName()

  const hasAllDirectCities = directCities.length === Object.keys(directDcGroupedByCityMap ?? {}).length

  const directCitiesNames = directCities.map((name) => getDcCityName({ name, isTransit: false }))
  const transitCitiesNames = transitCities.map((name) => getDcCityName({ name, isTransit: true }))

  const items = [...directCitiesNames, ...transitCitiesNames]

  if (isLoading) {
    return null
  }

  if (!items.length) {
    return <>{EMPTY_SYMBOL}</>
  }

  return hasAllDirectCities ? <I18n path="all" /> : <ArrayCell items={items} />
}
