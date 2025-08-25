import { GappedFlex, Text } from '@ecom-web/react-backoffice-ui'
import type { FC, PropsWithChildren } from 'react'

interface StepPropsType {
  number: number
  title: string
  description: string
}

export const Step: FC<PropsWithChildren<StepPropsType>> = ({ number, title, description, children }) => (
  <GappedFlex flexDirection="column">
    <GappedFlex flexDirection="column" gapSize="xsmall">
      <Text isBold size="p2">
        {number}. {title}
      </Text>
      <Text color="gray" size="p2">
        {description}
      </Text>
    </GappedFlex>

    {children}
  </GappedFlex>
)
