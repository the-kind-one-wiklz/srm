type GetNotEmptyArrayOrUndefinedType = <TItemType = unknown>(
  data: TItemType | TItemType[] | null | undefined,
) => TItemType[] | undefined

export const getNotEmptyArrayOrUndefined: GetNotEmptyArrayOrUndefinedType = (data) => {
  if (!data) {
    return undefined
  }

  const array = Array.isArray(data) ? data : [data]

  if (!array.length) {
    return undefined
  }

  return array
}
