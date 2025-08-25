export type ConvertLocalToUTCDateType = (ISODateString: string | null) => string | null

export const convertLocalToUTCDate: ConvertLocalToUTCDateType = (ISODateString) => {
  if (!ISODateString) {
    return ISODateString
  }

  const date = new Date(ISODateString)

  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())).toISOString()
}
