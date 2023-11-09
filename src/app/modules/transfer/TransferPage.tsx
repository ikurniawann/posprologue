import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {TransferList} from './transfer-list/TransferList'

const transferBreadcrumbs = [
  {
    title: 'Transfer Raw Material',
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
    title: 'Transfer',
    path: '/raw-material/transfer/list',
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
              <PageTitle breadcrumbs={transferBreadcrumbs}>Transfer Raw Material List</PageTitle>
              <TransferList />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/raw-material/transfer/list' />} />
    </Routes>
  )
}

export default TransferPage
