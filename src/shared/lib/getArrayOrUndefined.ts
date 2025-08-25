// eslint-disable-next-line @typescript-eslint/no-explicit-any
type GetArrayOrUndefinedType = (value: any) => any[] | undefined

export const getArrayOrUndefined: GetArrayOrUndefinedType = (value) => (Array.isArray(value) ? value : undefined)
