import { NotFound, NotFoundContext } from '@ecom-web/react-backoffice-ui'
import { type FC, useContext } from 'react'
import { Outlet } from 'react-router-dom'

export const LayoutContent: FC = () => {
  const { isNotFound } = useContext(NotFoundContext)

  if (isNotFound) {
    return <NotFound />
  }

  return <Outlet />
}
