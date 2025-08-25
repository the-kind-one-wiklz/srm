import { Note, Text } from '@ecom-web/react-backoffice-ui'
import { type FC, useMemo } from 'react'

import type { PriceListFragment } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'
import { DistributionCenterCityName } from 'src/shared/ui/DistributionCenterCityName'

import { I18N_ROOT_KEY } from '../config/consts'

interface AvailableTransitsNotePropsType {
  priceListGeo: PriceListFragment['priceListsGeo']
}

export const AvailableTransitsNote: FC<AvailableTransitsNotePropsType> = ({ priceListGeo }) => {
  const { t } = useI18nProvider(`${I18N_ROOT_KEY}.PriceListViewGeoModal.AvailableTransitsNote`)

  const { cityMap } = useDarkstoreCitiesMap()
  const supportedTransits = useMemo(() => {
    if (!cityMap) {
      return []
    }

    const items = priceListGeo.distributionCenters.reduce<string[]>((acc, { dc, transitByDc }) => {
      if (!transitByDc && dc.supportsTransit) {
        acc.push(cityMap[dc.dcCity.id]?.name ?? '')
      }
      return acc
    }, [])

    return [...new Set(items)]
  }, [cityMap, priceListGeo.distributionCenters])

  return (
    <Note>
      <Text size="p2" whiteSpace="pre-line">
        {t('text')}
      </Text>
      <ol className="margL_8">
        {supportedTransits.map((cityName, index) => (
          <li className="text-block_size_p2" key={cityName}>
            {index + 1}. <DistributionCenterCityName isTransit cityName={cityName} />
          </li>
        ))}
      </ol>
    </Note>
  )
}
