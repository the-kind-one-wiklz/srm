import { generateUsePaginationQuery } from 'src/shared/lib/generateUsePaginationQuery'

import {
  GetContractsDocument,
  type GetContractsFragment,
  type GetContractsQuery,
  type GetContractsQueryVariables,
} from '../api/getContracts/__generated__/getContracts'

export const useGetContractsPaginationQuery = generateUsePaginationQuery<
  GetContractsQuery,
  GetContractsQueryVariables,
  GetContractsFragment
>({ name: 'srmContracts', query: GetContractsDocument })
