import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { TransferReceiveAdd } from './transfer-receive-add/TransferReceiveAdd'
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
    title: 'Raw Material Transfer Receive',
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
    title: 'Raw Material Transfer Receive List',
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
          path='transfer/receive/list'
          element={
            <>
              <PageTitle breadcrumbs={transferBreadcrumbs}>
                Raw Material Transfer Receive List
              </PageTitle>
              <TransferReceiveListWrapper />
            </>
          }
        />
      </Route>
      <Route
        path='transfer/receive/add'
        element={
          <>
            <PageTitle breadcrumbs={addTransferReceiveBreadcrumbs}>Add Transfer Receive</PageTitle>
            <TransferReceiveAdd />
          </>
        }
      />
      <Route
        path='transfer/receive/detail/:id'
        element={
          <>
            <PageTitle breadcrumbs={addTransferReceiveBreadcrumbs}>
              TransferReceive Detail
            </PageTitle>
            <TransferReceiveAdd />
          </>
        }
      />
      <Route index element={<Navigate to='/raw-material/transfer/receive/list' />} />
    </Routes>
  )
}

export default TransferReceivePage
