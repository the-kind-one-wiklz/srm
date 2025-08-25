import { ISO8601_DATE_TIME_FORMAT, formatDateByTimeZone } from '@ecom-web/react-backoffice-ui'

import { DEFAULT_TIMEZONE } from '../config/timezones'

type ConvertDateToDefaultTimeZoneType = (date: string, options?: { preserveTime?: boolean }) => string

export const convertDateToDefaultTimeZone: ConvertDateToDefaultTimeZoneType = (date, options = {}) => {
  const { preserveTime = false } = options

  if (date.length === 10) {
    // дата без таймзоны. Не надо ее преобразовывать
    return date
  }

  const defaultTimeZoneDate = formatDateByTimeZone({
    date,
    timezone: DEFAULT_TIMEZONE,
    pattern: ISO8601_DATE_TIME_FORMAT,
  })

  if (preserveTime) {
    return defaultTimeZoneDate
  }

  // возвращаем дату без времени и тайм зоны, чтобы браузер отображал всегда одну и ту же дату
  return defaultTimeZoneDate.slice(0, 10)
}
