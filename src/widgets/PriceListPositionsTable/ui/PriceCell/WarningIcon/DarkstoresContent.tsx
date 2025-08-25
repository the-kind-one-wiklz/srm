import { Text } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import type { SrmMissingRegularPriceData } from 'src/__generated__/globalTypes'
import type { PriceListFragment } from 'src/entities/PriceList'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { useDarkstoreCitiesInfo } from 'src/shared/model/useDarkstoreCitiesInfo'

import { I18N_ROOT_KEY } from '../../../config/consts'

interface DarkstoresContentPropsType {
  warningData: SrmMissingRegularPriceData
  priceListsGeo: PriceListFragment['priceListsGeo']
}

export const DarkstoresContent: FC<DarkstoresContentPropsType> = ({
  warningData,
  priceListsGeo: { darkstores, cities },
}) => {
  const { I18n, t } = useI18nProvider(I18N_ROOT_KEY)

  const { selectedCities, selectedDarkstoresCount, isLoading } = useDarkstoreCitiesInfo({
    darkstores,
    cities,
  })

  if (isLoading) {
    return <I18n path="warnings.emptyPriceLoading" />
  }

  const count = selectedCities.length
  const missingPriceCities = warningData.cities.length

  return (
    <Text as="div">
      {t('warnings.emptyPrice', {
        count,
        missingPriceCities,
      })}
      {warningData.cities.map(({ name, id, warehousesCount }, index) => (
        <Text as="span" key={id}>
          {t('warnings.darkstoreListItem', {
            index: index + 1,
            city: name,
            warehousesCount,
            count: selectedCities.find((city) => city.name === name)?.selectedDarkstoresCount ?? 0,
          })}
        </Text>
      ))}
    </Text>
  )
}
