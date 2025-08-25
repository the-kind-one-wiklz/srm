import { convertLocalToUTCDate } from 'src/shared/lib/convertLocalToUTCDate'

type GetDateType = (date: unknown) => string | undefined

export const getDate: GetDateType = (date) => {
  if (typeof date !== 'string') {
    return undefined
  }

  return convertLocalToUTCDate(date) ?? undefined
}
