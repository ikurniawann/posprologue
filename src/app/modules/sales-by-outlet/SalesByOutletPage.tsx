import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { SalesByOutletListWrapper } from './sales-by-outlet-list/SalesByOutletList'

const salesByOutletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Report',
    path: '',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
  {
    title: 'Sales',
    path: '',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const SalesByOutletPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='outlet/list'
          element={
            <>
              <PageTitle breadcrumbs={salesByOutletBreadcrumbs}>Sales By Outlet</PageTitle>
              <SalesByOutletListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/outlet-transaction' />} />
      </Route>
    </Routes>
  )
}

export default SalesByOutletPage
