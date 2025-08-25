import { useCallback } from 'react'
import { generatePath, useNavigate } from 'react-router-dom'

import { CONTRACT_ROUTE } from '../config/routes'

type UseContractNavigateType = () => (params: { contractId: string }) => void

export const useContractNavigate: UseContractNavigateType = () => {
  const navigate = useNavigate()

  return useCallback(
    ({ contractId }) => {
      navigate(generatePath(CONTRACT_ROUTE, { contractId, '*': null }))
    },
    [navigate],
  )
}
