import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {ProductStockListWrapper} from './product-stock-list/ProductPriceList'

const productStockBreadcrumbs: Array<PageLink> = [
  {
    title: 'Stock Product',
    path: '#',
    isSeparator: false,
    isActive: true,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const ProductStockOpnamePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/product-stock/stock-opname'
          element={
            <>
              <PageTitle breadcrumbs={productStockBreadcrumbs}>Stock Opname Product</PageTitle>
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
