import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import StoreRequestReceiveAddWrapper from './store-request-receive-add/StoreRequestReceiveAdd'
import { StoreRequestReceiveListWrapper } from './store-request-receive-list/StoreRequestReceiveList'

const storeRequestReceiveBreadcrumbs = [
  {
    title: 'Raw Material',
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

const addStoreRequestReceiveBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material Store Request Receive',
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
    title: 'Raw Material Store Request Receive List',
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

const StoreRequestReceivePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='store-request/receive/list'
          element={
            <>
              <PageTitle breadcrumbs={storeRequestReceiveBreadcrumbs}>
                Raw Material Store Request Receive List
              </PageTitle>
              <StoreRequestReceiveListWrapper />
            </>
          }
        />
      </Route>
      <Route
        path='store-request/receive/add'
        element={
          <>
            <PageTitle breadcrumbs={addStoreRequestReceiveBreadcrumbs}>
              Add Store Request Receive
            </PageTitle>
            <StoreRequestReceiveAddWrapper />
          </>
        }
      />
      <Route
        path='store-request/receive/edit/:id'
        element={
          <>
            <PageTitle breadcrumbs={addStoreRequestReceiveBreadcrumbs}>
              Edit Store Request Receive
            </PageTitle>
            <StoreRequestReceiveAddWrapper />
          </>
        }
      />
      <Route
        path='store-request/receive/detail/:id'
        element={
          <>
            <PageTitle breadcrumbs={addStoreRequestReceiveBreadcrumbs}>
              Store Request Receive Detail
            </PageTitle>
            <StoreRequestReceiveAddWrapper />
          </>
        }
      />
      <Route index element={<Navigate to='/raw-material/store-request/receive/list' />} />
    </Routes>
  )
}

export default StoreRequestReceivePage
