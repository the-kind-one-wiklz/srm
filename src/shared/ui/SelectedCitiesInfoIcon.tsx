import { Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { type FC, useMemo } from 'react'

import { SrmDeliverySchemaCode } from 'src/__generated__/globalTypes'
import { ReactComponent as InfoIcon } from 'src/shared/icons/ico_info_square.svg'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { type CityType, type DarkstoreType, useDarkstoreCitiesInfo } from 'src/shared/model/useDarkstoreCitiesInfo'

interface SelectedCitiesInfoIconPropsType {
  darkstores: DarkstoreType[]
  cities: CityType[]
  deliverySchemaCode: SrmDeliverySchemaCode
}

export const SelectedCitiesInfoIcon: FC<SelectedCitiesInfoIconPropsType> = ({
  darkstores,
  cities,
  deliverySchemaCode,
}) => {
  const { I18n } = useI18nProvider('shared.ui.SelectedCitiesInfoIcon')

  const { totalCitiesCount, selectedCities, selectedDarkstoresCount, totalDarkstoresCount } = useDarkstoreCitiesInfo({
    darkstores,
    cities,
  })

  const tooltipContent = useMemo(() => {
    if (deliverySchemaCode === SrmDeliverySchemaCode.DISTRIBUTION_CENTER) {
      return (
        <div>
          <Text>
            <I18n path="selectedCities" values={{ selectedCount: selectedCities.length, count: totalCitiesCount }} />{' '}
          </Text>
          {selectedCities.map(({ name }, index) => (
            <Text key={index}>{name}</Text>
          ))}
        </div>
      )
    }

    return (
      <div>
        <Text>
          <I18n
            path="selectedDarkstores"
            values={{ selectedCount: selectedDarkstoresCount, count: totalDarkstoresCount }}
          />{' '}
        </Text>
        {selectedCities.map(({ name, selectedDarkstoresCount, totalDarkstoresCount }, index) => (
          <Text key={index}>
            <I18n path="city" values={{ name, count: selectedDarkstoresCount, totalCount: totalDarkstoresCount }} />{' '}
          </Text>
        ))}
      </div>
    )
  }, [totalCitiesCount, selectedCities, selectedDarkstoresCount, totalDarkstoresCount, I18n, deliverySchemaCode])

  return (
    <Tooltip content={tooltipContent} placement="top" trigger="click">
      <InfoIcon />
    </Tooltip>
  )
}
