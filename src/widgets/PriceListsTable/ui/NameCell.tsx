import { EllipsisTooltip, GappedFlex } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { SrmPriceListSource } from 'src/__generated__/globalTypes'
import { PriceListSource } from 'src/entities/PriceList'

interface NameCellPropsType {
  name: string
  source: SrmPriceListSource
}

export const NameCell: FC<NameCellPropsType> = ({ name, source }) => (
  <GappedFlex className="over_hide" flexDirection="column" gapSize="xsmall">
    <EllipsisTooltip placement="top">{name}</EllipsisTooltip>
    {source === SrmPriceListSource.MPSH && <PriceListSource color="gray" source={source} />}
  </GappedFlex>
)
