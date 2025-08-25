import { useCallback } from 'react'
import { createSearchParams, generatePath, useNavigate } from 'react-router-dom'

import { ACTIVE_ITEM_PARAM_NAME } from '../config/consts'
import { SUPPLIERS_ROUTE } from '../config/routes'

type UseSuppliersNavigateType = () => (params: { supplierId?: string }) => void

export const useSuppliersNavigate: UseSuppliersNavigateType = () => {
  const navigate = useNavigate()

  return useCallback(
    ({ supplierId }) => {
      const urlParams: Record<string, string> = {}

      if (supplierId) {
        urlParams[ACTIVE_ITEM_PARAM_NAME] = supplierId
      }

      const searchParams = createSearchParams(urlParams).toString()

      const searchString = searchParams ? `?${searchParams}` : ''

      navigate(generatePath(SUPPLIERS_ROUTE, { '*': null }) + searchString)
    },
    [navigate],
  )
}
