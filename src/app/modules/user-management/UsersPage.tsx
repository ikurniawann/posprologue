import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
// import { PageLink } from '../../../_metronic/layout/core'
import {UserEditWrapper} from './user-edit/UserEdit'
import {UsersListWrapper} from './users-list/UsersList'

// const usersBreadcrumbs: Array<PageLink> = [
//   {
//     title: 'Users Management',
//     path: '/apps/user-management/users',
//     isSeparator: false,
//     isActive: false,
//   },
//   {
//     title: '',
//     path: '',
//     isSeparator: true,
//     isActive: false,
//   },
// ]

const UsersPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='users'
          element={
            <>
              <UsersListWrapper />
            </>
          }
        />
        <Route
          path='users/user-edit'
          element={
            <>
              <UserEditWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/apps/user-management/users' />} />
    </Routes>
  )
}

export default UsersPage
