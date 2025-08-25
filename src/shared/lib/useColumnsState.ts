import type { DataTableColumnType, DataTableColumnsStateType } from '@ecom-web/react-backoffice-ui'
import { useCallback, useEffect, useMemo } from 'react'
import { useLocalStorage } from 'react-use'

const SELECT_COLUMN_NAME = 'select'

/** TODO: Это фикс хука из DataTable. В версии из пакета pinky-common при перемещении столбцов при перезагрузке страницы колонки сбрасываются до дефолтных. Внести фикс в бекофис */
/** This hook initialises the state and saves to the Local Storage 'name', 'isHidden' properties, returns enriched columns object by defaultColumns */
export function useColumnsState<TData extends object, TSortBy = undefined>(
  name: string,
  defaultColumns: DataTableColumnType<TData, TSortBy>[],
): {
  setColumns: (columns: DataTableColumnType<TData, TSortBy>[]) => void
  columns: DataTableColumnType<TData, TSortBy>[]
} {
  const defaultColumnsName = useMemo<DataTableColumnsStateType>(
    () => defaultColumns.map(({ name, isHidden }) => ({ name, isHidden })),
    [defaultColumns],
  )
  const [columnNames, setColumnNames] = useLocalStorage<DataTableColumnsStateType>(name, defaultColumnsName)

  // The localStorage state will reset when default columns updated.
  // Without that condition you can't see new columns in table.
  useEffect(() => {
    setColumnNames((currentColumnNames) => {
      const defaultColumnNamesString = defaultColumnsName
        .map(({ name }) => name)
        .sort()
        .toString()
      const currentColumnNamesString = currentColumnNames
        ?.map(({ name }) => name)
        .sort()
        .toString()

      if (defaultColumnNamesString === currentColumnNamesString) {
        return currentColumnNames
      }

      return defaultColumnsName
    })
  }, [defaultColumnsName, setColumnNames])

  const columns = useMemo(
    () =>
      columnNames?.reduce<DataTableColumnType<TData, TSortBy>[]>((columns, { name, isHidden }) => {
        const defaultColumn = defaultColumns.find((defaultColumn) => defaultColumn.name === name)

        if (defaultColumn) {
          columns.push({ ...defaultColumn, isHidden })
        }

        return columns
      }, []),
    [defaultColumns, columnNames],
  )

  const setColumns = useCallback(
    (columns: DataTableColumnType<TData, TSortBy>[]) => {
      setColumnNames(
        columns.filter(({ name }) => name !== SELECT_COLUMN_NAME).map(({ name, isHidden }) => ({ name, isHidden })),
      )
    },
    [setColumnNames],
  )

  return { columns: columns ?? [], setColumns }
}
