import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import TableManagementOutletListWrapper from '../table-management-outlet/table-management-outlet-list/TableManagementOutletList'
import OutletListWrapper from './outlet-table-list/OutletList'

const outletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Table Management',
    path: '/master-data/outlet-table/list',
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

const addOutletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Table Management List',
    path: '/master-data/outlet-table/list',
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

const OutletTablePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/list'
          element={
            <>
              <PageTitle breadcrumbs={outletBreadcrumbs}>Table Management List</PageTitle>
              <OutletListWrapper />
            </>
          }
        />
        <Route
          path='/table-management/:id'
          element={
            <>
              <PageTitle breadcrumbs={addOutletBreadcrumbs}>Table Outlet List</PageTitle>
              <TableManagementOutletListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/outlet-table/list' />} />
      </Route>
    </Routes>
  )
}

export default OutletTablePage
