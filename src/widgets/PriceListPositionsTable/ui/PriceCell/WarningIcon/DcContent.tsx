import { Text } from '@ecom-web/react-backoffice-ui'
import _groupBy from 'lodash/groupBy'
import type { FC } from 'react'

import type { SrmMissingRegularPriceData } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'

import { I18N_ROOT_KEY } from '../../../config/consts'

interface DcContentPropsType {
  warningData: SrmMissingRegularPriceData
  priceListsGeo: PriceListFragment['priceListsGeo']
}

export const DcContent: FC<DcContentPropsType> = ({ warningData, priceListsGeo }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  const missingPriceCities = warningData.cities.map(({ name }) => name)

  const totalDcsCount = Object.keys(_groupBy(priceListsGeo.distributionCenters, (item) => item.dc.dcCity.id)).length
  const missingPriceDcs = missingPriceCities.length

  return (
    <Text as="div">
      {t('warnings.emptyPriceDc', {
        totalDcsCount,
        missingPriceDcs,
      })}
      {missingPriceCities.map((city, index) => (
        <Text as="span" key={city}>
          {t('warnings.dcListItem', {
            index: index + 1,
            city,
          })}
        </Text>
      ))}
    </Text>
  )
}
