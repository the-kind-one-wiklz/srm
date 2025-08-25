import {
  GetDistributionCentersDocument,
  type GetDistributionCentersQuery,
  type GetDistributionCentersQueryVariables,
} from '../api/getDistributionCenters/__generated__/getDistributionCenters'
import { generateUseAllPagesQuery } from '../lib/generateUseAllPagesQuery'

export const useGetAllDistributionCenters = generateUseAllPagesQuery<
  GetDistributionCentersQuery,
  GetDistributionCentersQueryVariables
>({
  query: GetDistributionCentersDocument,
})
