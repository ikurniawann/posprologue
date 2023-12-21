import { PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { StoreRequestAddWrapper } from './store-request-add/StoreRequestAdd'
import { StoreRequestListWrapper } from './store-request-list/StoreRequestList'

const storeRequestBreadcrumbs = [
  {
    title: 'Store Request Raw Material',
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

const addStoreRequestBreadcrumbs = [
  {
    title: 'Store Request Raw Material',
    path: '/raw-material/store-request/request/list',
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

const StoreRequestPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='store-request/request/list'
          element={
            <>
              <PageTitle breadcrumbs={storeRequestBreadcrumbs}>
                Store Request Raw Material List
              </PageTitle>
              <StoreRequestListWrapper />
            </>
          }
        />
        <Route
          path='store-request/request/add'
          element={
            <>
              <PageTitle breadcrumbs={addStoreRequestBreadcrumbs}>
                Add Store Request Raw Material
              </PageTitle>
              <StoreRequestAddWrapper />
            </>
          }
        />
        <Route
          path='store-request/request/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addStoreRequestBreadcrumbs}>
                Store Request Raw Material Detail
              </PageTitle>
              <StoreRequestAddWrapper />
            </>
          }
        />
        <Route
          path='store-request/request/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addStoreRequestBreadcrumbs}>
                Edit Store Request Raw Material
              </PageTitle>
              <StoreRequestAddWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/raw-material/store-request/request/list' />} />
    </Routes>
  )
}

export default StoreRequestPage
