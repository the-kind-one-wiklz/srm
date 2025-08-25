import { type Dispatch, useCallback, useMemo, useState } from 'react'

import { DEFAULT_SELECTION_PAGINATION_STATE } from '../config/tableConsts'
import type { SelectablePaginationDataTableSelectionType } from '../config/tableTypes'

type UseSelectablePaginationDataTableStateType = <TData>(
  defaultState?: SelectablePaginationDataTableSelectionType<TData>,
) => {
  selected: SelectablePaginationDataTableSelectionType<TData>
  onSelect: Dispatch<SelectablePaginationDataTableSelectionType<TData>>
  reset(): void
}

export const useSelectablePaginationDataTableState: UseSelectablePaginationDataTableStateType = (
  defaultState = DEFAULT_SELECTION_PAGINATION_STATE,
) => {
  const [selected, setSelected] = useState(defaultState)

  const reset = useCallback(() => {
    setSelected(defaultState)
  }, [defaultState])

  return useMemo(
    () => ({
      selected,
      onSelect: setSelected,
      reset,
    }),
    [reset, selected],
  )
}
