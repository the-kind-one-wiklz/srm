export type DataType<T = undefined> = Record<string, string | string[] | T>

interface TransformUrlParamsType {
  input: (urlData: URLSearchParams) => DataType<number>
  output: (data: DataType<null | number | boolean>) => Record<string, string>
}

const arrayPostfix = '[]'
const numberPostfix = '%'
const arraySeparator = '|'

export const transformUrlParams: TransformUrlParamsType = {
  input: (urlData) => {
    const result: DataType<number> = {}

    for (const [key, value] of urlData) {
      if (key.endsWith(arrayPostfix)) {
        result[key.slice(0, -arrayPostfix.length)] = value.split(arraySeparator)
      } else if (key.endsWith(numberPostfix)) {
        result[key.slice(0, -numberPostfix.length)] = Number(value)
      } else {
        result[key] = value
      }
    }

    return result
  },
  output: (data) => {
    const urlParams: Record<string, string> = {}

    Object.entries(data).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        urlParams[`${key}${arrayPostfix}`] = value.join(arraySeparator)
      } else if (typeof value === 'number') {
        urlParams[`${key}${numberPostfix}`] = value.toString()
      } else if (value) {
        urlParams[key] = value.toString()
      }
    })

    return urlParams
  },
}
