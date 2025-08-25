import type { GetContractsQueryVariables } from 'src/entities/Contract'

export type FilterType = Pick<
  GetContractsQueryVariables['filterSet'],
  'searchQuery' | 'supplierIds' | 'cityIds' | 'productCategoryIds'
>
