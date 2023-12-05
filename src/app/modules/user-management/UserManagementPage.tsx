import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
// import { PageLink } from '../../../_metronic/layout/core'
import {PageLink, PageTitle} from '@/_metronic/layout/core'
import EditUserManagementWrapper from './user-management-edit/UserManagementEdit'
import {UserManagementListWrapper} from './user-management-list/UserManagementList'

const userManagementBreadcrumbs: Array<PageLink> = [
  {
    title: 'User Management',
    path: '/user-management/user-management/list',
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

const editUserManagementBreadcrumbs: Array<PageLink> = [
  {
    title: 'User Management',
    path: '/user-management/user-management/list',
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
    title: 'User Management List',
    path: '/user-management/user-management/list',
    isSeparator: false,
    isActive: false,
  },
]

const UserManagementPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='user-management/list'
          element={
            <>
              <PageTitle breadcrumbs={userManagementBreadcrumbs}>User Management List</PageTitle>
              <UserManagementListWrapper />
            </>
          }
        />
        <Route
          path='user-management/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={editUserManagementBreadcrumbs}>
                Edit User Management
              </PageTitle>
              <EditUserManagementWrapper />
            </>
          }
        />
        <Route
          path='user-management/add'
          element={
            <>
              <PageTitle breadcrumbs={editUserManagementBreadcrumbs}>Add User Management</PageTitle>
              <EditUserManagementWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/user-management/user-management/list' />} />
    </Routes>
  )
}

export default UserManagementPage
