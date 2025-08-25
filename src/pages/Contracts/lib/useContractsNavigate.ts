import { useCallback } from 'react'
import { createSearchParams, generatePath, useNavigate } from 'react-router-dom'

import { CONTRACTS_STATUS_ROUTE, DEFAULT_ROUTE } from '../config/routes'
import type { FilterType } from '../config/types'

import { transformUrlData } from './transformUrlData'

type UseContractsNavigateType = () => (params: { status: 'active' | 'inactive' } & FilterType) => void

export const useContractsNavigate: UseContractsNavigateType = () => {
  const navigate = useNavigate()

  return useCallback(
    ({ status, ...filter }) => {
      const searchParams = createSearchParams(transformUrlData.output(filter)).toString()

      const searchString = searchParams ? `?${searchParams}` : ''

      if (status === 'inactive') {
        navigate(generatePath(CONTRACTS_STATUS_ROUTE, { status: 'inactive' }) + searchString)
      } else {
        navigate(generatePath(DEFAULT_ROUTE) + searchString)
      }
    },
    [navigate],
  )
}
