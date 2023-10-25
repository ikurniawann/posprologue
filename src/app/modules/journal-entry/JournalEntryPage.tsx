import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import JournalEntryWrapper from './jurnal-entry-edit/JournalEntryEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance & Accounting',
    path: '/finance-of-accounting/journal-entry',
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

const JournalEntryPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/journal-entry'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Journal Entry
              </PageTitle>
              <JournalEntryWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/journal-entry' />} />
      </Route>
    </Routes>
  )
}

export default JournalEntryPage
