import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import CashFlowListWrapper from './cash-flow-list/CashFlowList'
const cashFlowBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance & Accounting',
    path: '/finance-of-accounting/cash-flow/list',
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


const CashFlowPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/cash-flow/list'
          element={
            <>
              <PageTitle breadcrumbs={cashFlowBreadcrumbs}>
                Cash Flow
              </PageTitle>
              <CashFlowListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/cash-flow/list' />} />
      </Route>
    </Routes>
  )
}

export default CashFlowPage
