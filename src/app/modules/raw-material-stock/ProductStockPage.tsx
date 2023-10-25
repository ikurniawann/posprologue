import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {ProductStockListWrapper} from './raw-material-stock-list/ProductPriceList'

const productStockBreadcrumbs: Array<PageLink> = []

const ProductStockPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/product-stock/list'
          element={
            <>
              <PageTitle breadcrumbs={productStockBreadcrumbs}>Stock</PageTitle>
              <ProductStockListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/product/product-stock/list' />} />
      </Route>
    </Routes>
  )
}

export default ProductStockPage
