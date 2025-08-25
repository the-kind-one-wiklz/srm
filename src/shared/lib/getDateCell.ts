import { getDateString } from './getDateString'

type GetDateCellType = (date: string | null | undefined) => string | null

export const getDateCell: GetDateCellType = (date) => {
  if (!date) {
    return null
  }

  return getDateString(date)
}
