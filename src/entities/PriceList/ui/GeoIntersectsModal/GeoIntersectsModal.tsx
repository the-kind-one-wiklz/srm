import { AlertModal, EMPTY_SYMBOL, Text, Tooltip } from '@ecom-web/react-backoffice-ui'
import { type FC, useMemo } from 'react'

import { useI18nProvider } from 'src/shared/lib/i18n'
import { useTranslationList } from 'src/shared/lib/useTranslationList'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'

interface GeoIntersectsModalPropsType {
  priceListsNames?: string[]
  darkstoresIds?: string[]
  citiesIds?: string[]
  onClose(): void
}

const MAX_GEO_COUNT = 3

export const GeoIntersectsModal: FC<GeoIntersectsModalPropsType> = ({
  priceListsNames,
  darkstoresIds,
  citiesIds,
  onClose,
}) => {
  const { I18n } = useI18nProvider('entities.PriceList.GeoIntersectsModal')
  const getTranslationList = useTranslationList()

  const { cityMap, darkstoreMap } = useDarkstoreCitiesMap()

  const names = useMemo(
    () => priceListsNames && getTranslationList(priceListsNames),
    [priceListsNames, getTranslationList],
  )
  const cities = useMemo(() => citiesIds?.map((id) => cityMap?.[id]?.name), [citiesIds, cityMap])
  const darkstores = useMemo(() => darkstoresIds?.map((id) => darkstoreMap?.[id]?.name), [darkstoresIds, darkstoreMap])

  const geoData = useMemo(() => (cities?.length ? cities : darkstores) ?? [], [cities, darkstores])
  const geoDataText = useMemo(() => geoData.join(', '), [geoData])
  const geoOverflowCount = useMemo(() => geoData.slice(MAX_GEO_COUNT).length, [geoData])

  if (!names) {
    return null
  }

  return (
    <AlertModal
      isVisible
      buttonContent={<I18n path="button" />}
      text={
        <>
          <I18n path="text" />
          <br />
          <I18n path="crossing" values={{ names }} />
          <br />
          <I18n path="geo" />
          {geoOverflowCount ? (
            <Tooltip content={geoDataText} placement="top">
              <Text isDisplayInline color="purple">
                {geoData.slice(0, MAX_GEO_COUNT).join(', ')}, +{geoOverflowCount}
              </Text>
            </Tooltip>
          ) : (
            <Text isDisplayInline color="purple">
              {geoDataText || EMPTY_SYMBOL}
            </Text>
          )}
          <br />
          <I18n path="footerText" />
        </>
      }
      title={<I18n path="title" />}
      onClose={onClose}
    />
  )
}
