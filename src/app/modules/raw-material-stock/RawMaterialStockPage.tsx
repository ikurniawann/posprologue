import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {RawMaterialStockListWrapper} from './raw-material-stock-list/RawMaterialStockList'

const rawMaterialStockBreadcrumbs: Array<PageLink> = [
  {
    title: 'Stock Raw Material',
    path: '/raw-material/stock-raw-material/stock/list',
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

const RawMaterialStockPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/stock-raw-material/stock/list'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialStockBreadcrumbs}>Stock List</PageTitle>
              <RawMaterialStockListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/raw-material/stock-raw-material/stock/list' />} />
      </Route>
    </Routes>
  )
}

export default RawMaterialStockPage
