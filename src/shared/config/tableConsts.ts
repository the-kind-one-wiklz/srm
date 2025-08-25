import type { SelectablePaginationDataTableSelectionType } from './tableTypes'

export const DEFAULT_SELECTION_PAGINATION_STATE: SelectablePaginationDataTableSelectionType<never> = {
  data: [],
  isAllChecked: false,
  isAllSelected: false,
  totalCount: 0,
}
