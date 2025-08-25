export interface SelectablePaginationDataTableSelectionType<TData> {
  data: TData[]
  isAllChecked: boolean
  isAllSelected: boolean
  totalCount: number
}
