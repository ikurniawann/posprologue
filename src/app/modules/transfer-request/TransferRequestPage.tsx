import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {TransferRequestList} from './transfer-request-list/TransferRequestList'
import {TransferRequestAdd} from './transfer-request-add/TransferRequestAdd'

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

const addTransferRequestBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material Transfer Request',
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
    title: 'Raw Material Transfer Request List',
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

const TransferRequestPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='transfer/request/list'
          element={
            <>
              <PageTitle breadcrumbs={transferBreadcrumbs}>
                Raw Material Transfer Request List
              </PageTitle>
              <TransferRequestList />
            </>
          }
        />
      </Route>
      <Route
        path='transfer/request/add'
        element={
          <>
            <PageTitle breadcrumbs={addTransferRequestBreadcrumbs}>Add Transfer Request</PageTitle>
            <TransferRequestAdd />
          </>
        }
      />
      <Route
        path='transfer/request/detail/:id'
        element={
          <>
            <PageTitle breadcrumbs={addTransferRequestBreadcrumbs}>
              TransferRequest Detail
            </PageTitle>
            <TransferRequestAdd />
          </>
        }
      />
      <Route index element={<Navigate to='/raw-material/transfer/request/list' />} />
    </Routes>
  )
}

export default TransferRequestPage
