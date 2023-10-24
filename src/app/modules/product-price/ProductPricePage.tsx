import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {ProductPriceListWrapper} from './product-price-list/ProductPriceList'

const productPriceBreadcrumbs: Array<PageLink> = []

const ProductPricePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/product-price'
          element={
            <>
              <PageTitle breadcrumbs={productPriceBreadcrumbs}>Product Price</PageTitle>
              <ProductPriceListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/product/product-price' />} />
      </Route>
    </Routes>
  )
}

export default ProductPricePage
