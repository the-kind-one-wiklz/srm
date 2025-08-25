import { GappedFlex, Text } from '@ecom-web/react-backoffice-ui'
import type { FC } from 'react'

import { getDateCell } from '../lib/getDateCell'
import { getTimeString } from '../lib/getTimeString'

interface DateAndTimeCellPropsType {
  date: string
}

export const DateAndTimeCell: FC<DateAndTimeCellPropsType> = ({ date }) => {
  return (
    <GappedFlex flexDirection="column" gapSize="xsmall">
      <Text>{getDateCell(date)}</Text>
      <Text color="gray">{getTimeString(date)}</Text>
    </GappedFlex>
  )
}
