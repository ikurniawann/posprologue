import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { TransferAdd } from './transfer-add/TransferAdd'
import { TransferListWrapper } from './transfer-list/TransferList'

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

const addTransferBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material Transfer',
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
    title: 'Raw Material Transfer List',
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

const TransferPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='transfer/list'
          element={
            <>
              <PageTitle breadcrumbs={transferBreadcrumbs}>Raw Material Transfer List</PageTitle>
              <TransferListWrapper />
            </>
          }
        />
      </Route>
      <Route
        path='transfer/add'
        element={
          <>
            <PageTitle breadcrumbs={addTransferBreadcrumbs}>Add Transfer</PageTitle>
            <TransferAdd />
          </>
        }
      />
      <Route
        path='transfer/detail/:id'
        element={
          <>
            <PageTitle breadcrumbs={addTransferBreadcrumbs}>Transfer Detail</PageTitle>
            <TransferAdd />
          </>
        }
      />
      <Route index element={<Navigate to='/raw-material/transfer/list' />} />
    </Routes>
  )
}

export default TransferPage
