import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import StoreRequestTransferAddWrapper from './store-request-transfer-add/StoreRequestTransferAdd'
import { StoreRequestTransferListWrapper } from './store-request-transfer-list/StoreRequestTransferList'

const storeRequestTransferBreadcrumbs = [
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

const addStoreRequestTransferBreadcrumbs: Array<PageLink> = [
  {
    title: 'Store Request Transfer Raw Material',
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
    title: 'Store Request Transfer Raw Material List',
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

const StoreRequestTransferPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='store-request/transfer/list'
          element={
            <>
              <PageTitle breadcrumbs={storeRequestTransferBreadcrumbs}>
                Store Request Transfer Raw Material List
              </PageTitle>
              <StoreRequestTransferListWrapper />
            </>
          }
        />
      </Route>
      <Route
        path='store-request/transfer/add'
        element={
          <>
            <PageTitle breadcrumbs={addStoreRequestTransferBreadcrumbs}>
              Add Store Request Transfer
            </PageTitle>
            <StoreRequestTransferAddWrapper />
          </>
        }
      />
      <Route
        path='store-request/transfer/edit/:id'
        element={
          <>
            <PageTitle breadcrumbs={addStoreRequestTransferBreadcrumbs}>
              Edit Store Request Transfer
            </PageTitle>
            <StoreRequestTransferAddWrapper />
          </>
        }
      />
      <Route
        path='store-request/transfer/detail/:id'
        element={
          <>
            <PageTitle breadcrumbs={addStoreRequestTransferBreadcrumbs}>
              Store Request Transfer Detail
            </PageTitle>
            <StoreRequestTransferAddWrapper />
          </>
        }
      />
      <Route index element={<Navigate to='/raw-material/store-request/transfer/list' />} />
    </Routes>
  )
}

export default StoreRequestTransferPage
