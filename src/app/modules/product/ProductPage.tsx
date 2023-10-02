import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {PageLink, PageTitle} from '../../../_metronic/layout/core'
import {ProductListWrapper} from './product-list/ProductList'

const productsBreadcrumbs: Array<PageLink> = [
  {
    title: 'Master Data',
    path: '/master-data/product/list',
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

const ProductPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='list'
          element={
            <>
              <PageTitle breadcrumbs={productsBreadcrumbs}>Product List</PageTitle>
              <ProductListWrapper />
            </>
          }
        />
        <Route path='add' element={<></>} />
        <Route path='edit' element={<></>} />
        <Route index element={<Navigate to='/master-data/product/list' />} />
      </Route>
    </Routes>
  )
}

export default ProductPage
