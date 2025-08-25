import { EMPTY_SYMBOL } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'

import { useDarkstoreCitiesInfo } from '../model/useDarkstoreCitiesInfo'

import { ArrayCell } from './ArrayCell/ArrayCell'

interface CitiesCellPropsType {
  cities: string[]
  isNewVersion?: boolean
}

export const CitiesCell: FC<CitiesCellPropsType> = ({ cities, isNewVersion }) => {
  const { I18n, t } = useI18nProvider('shared.ui.CitiesCell')

  const { totalCitiesCount, isLoading } = useDarkstoreCitiesInfo({})

  const hasAllCitiesSelected = totalCitiesCount === cities.length

  if (isLoading) {
    return null
  }

  if (!cities.length) {
    return <>{EMPTY_SYMBOL}</>
  }

  if (isNewVersion) {
    return (
      <ArrayCell
        isLabelAlwaysVisible
        isNewVersion
        items={cities}
        label={cities.length > 1 ? t('labelMultiple') : t('label')}
        totalCount={totalCitiesCount}
      />
    )
  }

  return hasAllCitiesSelected ? <I18n path="all" /> : <ArrayCell items={cities} />
}
