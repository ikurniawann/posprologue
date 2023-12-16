import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {TransactionHistoryListWrapper} from './transaction-history-list/TransactionHistoryList'
import { PageLink, PageTitle } from '@/_metronic/layout/core'
import TransactionHistoryDetail from './transaction-history-detail/TransactionHistoryDetail'
import TransactionHistoryDetailWrapper from './TransactionDetail'

const transactionHistoryBreadcrumbs: Array<PageLink> = [
  {
    title: 'Transaction History',
    path: '/apps/transaction-history',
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

const TransactionHistoryPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='transaction-history'
          element={
            <>
              <PageTitle breadcrumbs={[]}>Transaction History</PageTitle>
              <TransactionHistoryListWrapper />
            </>
          }
        />
        <Route
          path='transaction-history/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={transactionHistoryBreadcrumbs}>Transaction Detail</PageTitle>
              <TransactionHistoryDetailWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/apps/transaction-history' />} />
    </Routes>
  )
}

export default TransactionHistoryPage
