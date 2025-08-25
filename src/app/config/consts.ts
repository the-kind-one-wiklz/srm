import type { GqlProviderPropsType } from '@ecom-web/react-gql'

import { SrmErrorCode } from 'src/__generated__/globalTypes'

export const GQL_IN_MEMORY_CACHE_CONFIG: GqlProviderPropsType['inMemoryCacheConfig'] = {
  typePolicies: {
    SrmDistributionCenter: {
      keyFields: false,
    },
  },
}

export const EXCLUDED_ERROR_CODES_ON_USER_NOTIFY = Object.values(SrmErrorCode)
