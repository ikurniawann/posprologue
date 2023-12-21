import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import StockCardListWrapper from './stock-card-list/StockCardList'
const generalLedgerBreadcrumbs: Array<PageLink> = [
  {
    title: 'Stock Raw Material',
    path: '/raw-material/stock-raw-material/stock-card/list',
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


const StockCardPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/stock-raw-material/stock-card/list'
          element={
            <>
              <PageTitle breadcrumbs={generalLedgerBreadcrumbs}>
                Stock Card
              </PageTitle>
              <StockCardListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/raw-material/stock-raw-material/stock-card/list' />} />
      </Route>
    </Routes>
  )
}

export default StockCardPage
