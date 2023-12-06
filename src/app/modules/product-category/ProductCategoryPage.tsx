import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ProductCategoryEditWrapper from './product-category-edit/ProductCategoryEdit'
import {ProductCategoryListWrapper} from './product-category-list/ProductCategoryList'

const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product Category',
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

const addProductCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product Category',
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
    title: 'Product Category List',
    path: '/master-data/product/category/list',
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

const ProductCategoryPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/category/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Product Category List
              </PageTitle>
              <ProductCategoryListWrapper />
            </>
          }
        />
        <Route
          path='/category/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Category</PageTitle>
              <ProductCategoryEditWrapper />
            </>
          }
        />
        <Route
          path='/category/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Category</PageTitle>
              <ProductCategoryEditWrapper />
            </>
          }
        />
        <Route
          path='/category/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Category Detail</PageTitle>
              <ProductCategoryEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/product/category/list' />} />
      </Route>
    </Routes>
  )
}

export default ProductCategoryPage
