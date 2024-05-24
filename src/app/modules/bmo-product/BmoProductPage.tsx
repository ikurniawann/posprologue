import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes, useSearchParams } from 'react-router-dom'
import { BmoProductList } from './bmo-product-list/BmoProductList'
import BmoProductEditWrapper from './bmo-product-edit/BmoProductEdit'
// import ProductCategoryEditWrapper from './product-category-edit/ProductCategoryEdit'
// import {ProductCategoryListWrapper} from './product-category-list/ProductCategoryList'

const bmoRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product Bill of Material',
    path: '/product/bill-of-material/list',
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

const addBmoProductBreadcrumbs: Array<PageLink> = [
  {
    title: 'Product Bill of Material',
    path: '/product/bill-of-material/list',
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
    title: 'Product Bill of Material List',
    path: '/product/bill-of-material/list',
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

const BmoProductPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/bill-of-material/list'
          element={
            <>
              <PageTitle breadcrumbs={bmoRawMaterialBreadcrumbs}>
                Product Bill of Material List
              </PageTitle>
              <BmoProductList />
            </>
          }
        />
        <Route
          path='/bill-of-material/add'
          element={
            <>
              <PageTitle breadcrumbs={addBmoProductBreadcrumbs}>
                Add Product Bill of Material (Americano)
              </PageTitle>
              <BmoProductEditWrapper />
            </>
          }
        />
        <Route
          path='/bill-of-material/edit/:id'
          element={<Detail title='Edit Product Bill of Material' />}
        />
        <Route
          path='/bill-of-material/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addBmoProductBreadcrumbs}>
                Detail Product Bill of Material
              </PageTitle>
              <BmoProductEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/product/bill-of-material/list' />} />
      </Route>
    </Routes>
  )
}

const Detail = ({ title }: { title: string }) => {
  const [param] = useSearchParams()

  return (
    <>
      <PageTitle breadcrumbs={addBmoProductBreadcrumbs}>
        {`${title} (${param.get('product_name')})`}
      </PageTitle>
      <BmoProductEditWrapper />
    </>
  )
}

export default BmoProductPage
