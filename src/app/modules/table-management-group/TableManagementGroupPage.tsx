import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import TableManagementGroupListWrapper from './table-management-group-list/TableManagementGroupList'

const tableManagementGroupBreadcrumbs: Array<PageLink> = [
  {
    title: 'Table Management',
    path: '/master-data/table-management/list',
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

const TableManagementGroupPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/list'
          element={
            <>
              <PageTitle breadcrumbs={tableManagementGroupBreadcrumbs}>Table Management List</PageTitle>
              <TableManagementGroupListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/table-management/list' />} />
      </Route>
    </Routes>
  )
}

export default TableManagementGroupPage
