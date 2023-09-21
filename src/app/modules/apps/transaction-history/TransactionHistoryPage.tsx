import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { PageLink, PageTitle } from '../../../../_metronic/layout/core'
import { TransactionHistoryListWrapper } from './transaction-history-list/TransactionHistoryList'
import { TransactionReportWrapper } from '../report-transaction/TransactionReport'

const usersBreadcrumbs: Array<PageLink> = [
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
              {/* <PageTitle breadcrumbs={usersBreadcrumbs}>Transaction History list</PageTitle> */}
              <PageTitle>Transaction History list</PageTitle>
              <TransactionHistoryListWrapper />
              {/* <TransactionReportWrapper /> */}
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/apps/transaction-history' />} />
    </Routes>
  )
}

export default TransactionHistoryPage
