import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {PageLink, PageTitle} from '../../../_metronic/layout/core'
import ProductEditWrapper from './product-edit/ProductEdit'
import {ProductListWrapper} from './product-list/ProductList'

const productsBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product',
    path: '#',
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

const addProductsBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product',
    path: '#',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
  {
    title: 'Product List',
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
        <Route
          path='add'
          element={
            <>
              <PageTitle breadcrumbs={addProductsBreadcrumbs}>Add Product</PageTitle>
              <ProductEditWrapper />
            </>
          }
        />
        <Route
          path='edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductsBreadcrumbs}>Edit Product</PageTitle>
              <ProductEditWrapper />
            </>
          }
        />
        <Route
          path='detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductsBreadcrumbs}>Detail Product</PageTitle>
              <ProductEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/product/list' />} />
      </Route>
    </Routes>
  )
}

export default ProductPage
