import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ProfitLossListWrapper from './profit-loss-list/ProfitLossList'
const generalLedgerBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance & Accounting',
    path: '/finance-of-accounting/profit-loss/list',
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


const ProfitLossPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/profit-loss/list'
          element={
            <>
              <PageTitle breadcrumbs={generalLedgerBreadcrumbs}>
                Profit & Loss
              </PageTitle>
              <ProfitLossListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/profit-loss/list' />} />
      </Route>
    </Routes>
  )
}

export default ProfitLossPage
