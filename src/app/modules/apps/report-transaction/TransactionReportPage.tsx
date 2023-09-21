import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { PageLink, PageTitle } from '../../../../_metronic/layout/core'
import { TransactionReportWrapper } from './TransactionReport'

const usersBreadcrumbs: Array<PageLink> = [
  {
    title: 'Transaction Report',
    path: '/apps/report-transaction',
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

const TransactionReportPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='report-transaction'
          element={
            <>
              {/* <PageTitle breadcrumbs={usersBreadcrumbs}>Transaction Report</PageTitle> */}
              <PageTitle>Transaction Report</PageTitle>
              <TransactionReportWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/apps/report-transaction' />} />
    </Routes>
  )
}

export default TransactionReportPage
