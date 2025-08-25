/* eslint-disable import-x/no-duplicates */
import format from 'date-fns/format'
import max from 'date-fns/max'
import parse from 'date-fns/parse'

type GetMinPriceListEndDateType = (startDate: string | undefined, dateFormat: string) => string

export const getMinPriceListEndDate: GetMinPriceListEndDateType = (startDate, dateFormat) => {
  if (!startDate) {
    return format(new Date(), dateFormat)
  }

  const parsedStartDate = parse(startDate, dateFormat, new Date())
  const date = max([parsedStartDate, new Date()])

  return format(date, dateFormat)
}
