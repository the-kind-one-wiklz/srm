import { convertDateToDefaultTimeZone } from './convertDateToDefaultTimeZone'
import { i18nInstance } from './i18n'

type GetTimeStringType = (date: string) => string

export const getTimeString: GetTimeStringType = (date) =>
  i18nInstance.t('shared.lib.getTimeString.format', {
    date: convertDateToDefaultTimeZone(date, { preserveTime: true }),
  })
