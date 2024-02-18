import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import { PageLink, PageTitle } from '@/_metronic/layout/core'
import ClosingShiftHistoryDetailWrapper from './ClosingShiftDetail'
import { ClosingShiftHistoryListWrapper } from './closing-shift-history-list/ClosingShiftHistoryList'

const transactionHistoryBreadcrumbs: Array<PageLink> = [
  {
    title: 'Closing Shift History',
    path: '/apps/closing-shift-history',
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

const ClosingShiftHistoryPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='closing-shift-history'
          element={
            <>
              <PageTitle breadcrumbs={[]}>Closing Shift History</PageTitle>
              <ClosingShiftHistoryListWrapper />
            </>
          }
        />
        <Route
          path='closing-shift-history/detail/:id/:start_date/:end_date'
          element={
            <>
              <PageTitle breadcrumbs={transactionHistoryBreadcrumbs}>Closing Shift History Detail</PageTitle>
              <ClosingShiftHistoryDetailWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/apps/closing-shift-history' />} />
    </Routes>
  )
}

export default ClosingShiftHistoryPage
