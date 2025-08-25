import { NotFound } from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import { CONTRACT_ROUTE, Contract, useContractNavigate } from 'src/pages/Contract'
import { CONTRACTS_ROUTE, Contracts, useContractsNavigate } from 'src/pages/Contracts'
import {
  DEFAULT_ROUTE as SUPPLIERS_DEFAULT_ROUTE,
  SUPPLIERS_ROUTE,
  Suppliers,
  type SuppliersPropsType,
  useSuppliersNavigate,
} from 'src/pages/Suppliers'
import { DEFAULT_ROUTE as USERS_DEFAULT_ROUTE, Users } from 'src/pages/Users'

import { Root } from './Root'

export const AppRouter: FC = () => {
  const contractNavigate = useContractNavigate()
  const contractsNavigate = useContractsNavigate()
  const suppliersNavigate = useSuppliersNavigate()

  const handleNavigateSuppliersByContract = useCallback<SuppliersPropsType['onNavigateContracts']>(
    ({ supplierId }) => {
      contractsNavigate({ status: 'active', supplierIds: [supplierId] })
    },
    [contractsNavigate],
  )

  return (
    <Routes>
      <Route element={<Root />} errorElement={<NotFound />} path="/">
        <Route index element={<Navigate replace to={SUPPLIERS_DEFAULT_ROUTE} />} />
        <Route element={<Suppliers onNavigateContracts={handleNavigateSuppliersByContract} />} path={SUPPLIERS_ROUTE} />
        <Route element={<Contracts onContractNavigate={contractNavigate} />} path={CONTRACTS_ROUTE} />
        <Route
          element={<Contract onContractsNavigate={contractsNavigate} onSuppliersNavigate={suppliersNavigate} />}
          path={CONTRACT_ROUTE}
        />
        <Route element={<Users />} path={USERS_DEFAULT_ROUTE} />
        <Route element={<NotFound />} path="*" />
      </Route>
    </Routes>
  )
}
