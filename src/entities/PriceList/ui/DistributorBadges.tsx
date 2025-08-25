import { GappedFlex, Tooltip } from '@ecom-web/react-backoffice-ui'
import _sortBy from 'lodash/sortBy'
import type { FC, ReactNode } from 'react'

import { SrmDistributorCode } from 'src/__generated__/globalTypes'
import { DistributorBadge } from 'src/shared/ui/DistributorBadge'

type DistributorType =
  | { code: SrmDistributorCode; isDisabled?: false }
  | { code: SrmDistributorCode; isDisabled: true; message: ReactNode }

interface DistributorBadgesPropsType {
  distributors: DistributorType[]
}

export const DistributorBadges: FC<DistributorBadgesPropsType> = ({ distributors }) => {
  const sortedDistributors = _sortBy(distributors, (distributor) =>
    distributor.code === SrmDistributorCode.SMKT ? 0 : 1,
  )

  return (
    <GappedFlex gapSize="xsmall">
      {sortedDistributors.map((distributor) =>
        distributor.isDisabled ? (
          <Tooltip content={distributor.message} key={distributor.code} placement="top-end">
            <div>
              <DistributorBadge code={distributor.code} type="inactive" />
            </div>
          </Tooltip>
        ) : (
          <DistributorBadge code={distributor.code} key={distributor.code} />
        ),
      )}
    </GappedFlex>
  )
}
