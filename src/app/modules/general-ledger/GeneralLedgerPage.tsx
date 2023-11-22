import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import GeneralLedgerListWrapper from './general-ledger-list/GeneralLedgerList'
const generalLedgerBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance & Accounting',
    path: '/finance-of-accounting/general-ledger/list',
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


const GeneralLedgerPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/general-ledger/list'
          element={
            <>
              <PageTitle breadcrumbs={generalLedgerBreadcrumbs}>
                General Ledger
              </PageTitle>
              <GeneralLedgerListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/general-ledger/list' />} />
      </Route>
    </Routes>
  )
}

export default GeneralLedgerPage
