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

const ProductStockPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/product-stock/list'
          element={
            <>
              <PageTitle breadcrumbs={productStockBreadcrumbs}>Stock Product List</PageTitle>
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
