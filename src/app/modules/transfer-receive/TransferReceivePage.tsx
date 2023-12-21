import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import TransferReceiveAddWrapper from './transfer-receive-add/TransferReceiveAdd'
import { TransferReceiveListWrapper } from './transfer-receive-list/TransferReceiveList'

const transferBreadcrumbs = [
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

const addTransferReceiveBreadcrumbs: Array<PageLink> = [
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

const TransferReceivePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='store-request/receive/list'
          element={
            <>
              <PageTitle breadcrumbs={transferBreadcrumbs}>
                Raw Material Store Request Receive List
              </PageTitle>
              <TransferReceiveListWrapper />
            </>
          }
        />
      </Route>
      <Route
        path='store-request/receive/add'
        element={
          <>
            <PageTitle breadcrumbs={addTransferReceiveBreadcrumbs}>
              Add Store Request Receive
            </PageTitle>
            <TransferReceiveAddWrapper />
          </>
        }
      />
      <Route
        path='store-request/receive/edit/:id'
        element={
          <>
            <PageTitle breadcrumbs={addTransferReceiveBreadcrumbs}>
              Edit Store Request Receive
            </PageTitle>
            <TransferReceiveAddWrapper />
          </>
        }
      />
      <Route
        path='store-request/receive/detail/:id'
        element={
          <>
            <PageTitle breadcrumbs={addTransferReceiveBreadcrumbs}>
              Store Request Receive Detail
            </PageTitle>
            <TransferReceiveAddWrapper />
          </>
        }
      />
      <Route index element={<Navigate to='/raw-material/store-request/receive/list' />} />
    </Routes>
  )
}

export default TransferReceivePage
