import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ProductCollectionEditWrapper from './product-category-edit/ProductCollectionEdit'
import {ProductCollectionListWrapper} from './product-category-list/ProductCategoryList'

const productCollectionsBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product',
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

const addProductCollectionsBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product',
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
  {
    title: 'Collection',
    path: '/master-data/product/collection/list',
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

const ProductCollectionPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/collection/list'
          element={
            <>
              <PageTitle breadcrumbs={productCollectionsBreadcrumbs}>
                Product Collection List
              </PageTitle>
              <ProductCollectionListWrapper />
            </>
          }
        />
        <Route
          path='/collection/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCollectionsBreadcrumbs}>Add Collection</PageTitle>
              <ProductCollectionEditWrapper />
            </>
          }
        />
        <Route
          path='/collection/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCollectionsBreadcrumbs}>Edit Collection</PageTitle>
              <ProductCollectionEditWrapper />
            </>
          }
        />
        <Route
          path='/collection/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCollectionsBreadcrumbs}>
                Collection Detail
              </PageTitle>
              <ProductCollectionEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/product/collection/list' />} />
      </Route>
    </Routes>
  )
}

export default ProductCollectionPage
