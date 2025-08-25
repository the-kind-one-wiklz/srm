import type { DataTableSortingType } from '@ecom-web/react-backoffice-ui'
import { useLocalStorage } from 'react-use'

import type { SrmSortByContractsInput } from 'src/__generated__/globalTypes'

import { CONTRACTS_TABLE_SORTING_STATE } from '../config/consts'

export type ContractsTableSortingType = DataTableSortingType<SrmSortByContractsInput>

export const useContractsTableSorting = () =>
  useLocalStorage<ContractsTableSortingType>(CONTRACTS_TABLE_SORTING_STATE, {})
