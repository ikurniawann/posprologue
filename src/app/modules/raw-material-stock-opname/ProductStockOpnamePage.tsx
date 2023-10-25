import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {ProductStockListWrapper} from './raw-material-stock-opname-list/ProductPriceList'

const productStockBreadcrumbs: Array<PageLink> = []

const ProductStockOpnamePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/product-stock/stock-opname'
          element={
            <>
              <PageTitle breadcrumbs={productStockBreadcrumbs}>Stock</PageTitle>
              <ProductStockListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/product/product-stock/stock-opname' />} />
      </Route>
    </Routes>
  )
}

export default ProductStockOpnamePage
