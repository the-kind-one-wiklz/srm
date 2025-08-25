import type { GetPriceListsQueryVariables } from 'src/entities/PriceList'

export type PriceListsTableFilterType = Omit<GetPriceListsQueryVariables['filterSet'], 'contractId'> & {
  isMpsh?: boolean
}
