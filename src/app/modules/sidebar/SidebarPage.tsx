import {PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {SidebarAddWrapper} from './sidebar-add/SidebarAdd'
import {SidebarListWrapper} from './sidebar-list/SidebarList'

const sidebarBreadcrumbs = [
  {
    title: 'Sidebar',
    path: '#',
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

const addSidebarBreadcrumbs = [
  {
    title: 'Sidebar',
    path: '#',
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
    title: 'Sidebar List',
    path: '/master-data/sidebar/list',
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

const SidebarPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='sidebar/list'
          element={
            <>
              <PageTitle breadcrumbs={sidebarBreadcrumbs}>Sidebar List</PageTitle>
              <SidebarListWrapper />
            </>
          }
        />

        <Route
          path='sidebar/add'
          element={
            <>
              <PageTitle breadcrumbs={addSidebarBreadcrumbs}>Add Sidebar</PageTitle>
              <SidebarAddWrapper />
            </>
          }
        />

        <Route
          path='/sidebar/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addSidebarBreadcrumbs}>Edit Sidebar</PageTitle>
              <SidebarAddWrapper />
            </>
          }
        />
        <Route
          path='/sidebar/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addSidebarBreadcrumbs}>Sidebar Detail</PageTitle>
              <SidebarAddWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/sidebar/list' />} />
      </Route>
    </Routes>
  )
}

export default SidebarPage
