import { PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { StoreRequestApprovalAddWrapper } from './store-request-approval-add/StoreRequestApprovalAdd'
import { StoreRequestApprovalListWrapper } from './store-request-approval-list/StoreRequestApprovalList'

const storeRequestApprovalBreadcrumbs = [
  {
    title: 'Approval Store Request Raw Material',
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

const addStoreRequestApprovalBreadcrumbs = [
  {
    title: 'Approval Store Request Raw Material',
    path: '/raw-material/store-request/approval/list',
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

const StoreRequestApprovalPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='store-request/approval/list'
          element={
            <>
              <PageTitle breadcrumbs={storeRequestApprovalBreadcrumbs}>
                Approval Store Request Raw Material List
              </PageTitle>
              <StoreRequestApprovalListWrapper />
            </>
          }
        />
        <Route
          path='store-request/approval/add'
          element={
            <>
              <PageTitle breadcrumbs={addStoreRequestApprovalBreadcrumbs}>
                Add Approval Store Request Raw Material
              </PageTitle>
              <StoreRequestApprovalAddWrapper />
            </>
          }
        />
        <Route
          path='store-request/approval/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addStoreRequestApprovalBreadcrumbs}>
                Approval Store Request Raw Material Detail
              </PageTitle>
              <StoreRequestApprovalAddWrapper />
            </>
          }
        />
        <Route
          path='store-request/approval/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addStoreRequestApprovalBreadcrumbs}>
                Edit Approval Store Request Raw Material
              </PageTitle>
              <StoreRequestApprovalAddWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/raw-material/store-request/approval/list' />} />
    </Routes>
  )
}

export default StoreRequestApprovalPage
