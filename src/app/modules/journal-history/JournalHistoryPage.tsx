import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import JournalHistoryListWrapper from './journal-history-list/JournalHistoryList'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance & Accounting',
    path: '/finance-of-accounting/journal-history/list',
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


const JournalHistoryPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/journal-history/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Journal History
              </PageTitle>
              <JournalHistoryListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/journal-history/list' />} />
      </Route>
    </Routes>
  )
}

export default JournalHistoryPage
