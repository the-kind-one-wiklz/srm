import { convertDateToDefaultTimeZone } from './convertDateToDefaultTimeZone'
import { i18nInstance } from './i18n'

type GetDateStringType = (date: string) => string

export const getDateString: GetDateStringType = (date) =>
  i18nInstance.t('shared.lib.getDateString.format', { date: convertDateToDefaultTimeZone(date) })
