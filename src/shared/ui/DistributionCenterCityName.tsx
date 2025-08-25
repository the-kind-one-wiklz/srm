import type { FC } from 'react'

import { useGetDcCityName } from '../lib/getDcCityName'

interface DistributionCenterCityNamePropsType {
  cityName: string
  isTransit: boolean
}

export const DistributionCenterCityName: FC<DistributionCenterCityNamePropsType> = ({ cityName, isTransit }) => {
  const getDcCityName = useGetDcCityName()

  return <>{getDcCityName({ name: cityName, isTransit })}</>
}
