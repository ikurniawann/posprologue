import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import BalanceSheetListWrapper from './balance-sheet-list/BalanceSheetList'
const balanceSheetBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance & Accounting',
    path: '/finance-of-accounting/balance-sheet/list',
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


const BalanceSheetPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/balance-sheet/list'
          element={
            <>
              <PageTitle breadcrumbs={balanceSheetBreadcrumbs}>
                Balance Sheet
              </PageTitle>
              <BalanceSheetListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/balance-sheet/list' />} />
      </Route>
    </Routes>
  )
}

export default BalanceSheetPage
