import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import ProductCategoryEditWrapper from './product-category-edit/ProductCategoryEdit'
import { RawMaterialSupplierListWrapper } from './product-category-list/RawMaterialSupplierList'

const supplierBreadcrumbs: Array<PageLink> = [
  {
    title: 'Supplier',
    path: '/raw-material/purchase-order/supplier/list',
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

const addSupplierBreadcrumbs: Array<PageLink> = [
  {
    title: 'Supplier',
    path: '/raw-material/purchase-order/supplier/list',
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
    title: 'Supplier List',
    path: '/raw-material/purchase-order/supplier/list',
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

const RawMaterialSupplierPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/purchase-order/supplier/list'
          element={
            <>
              <PageTitle breadcrumbs={[]}>
                Supplier List
              </PageTitle>
              <RawMaterialSupplierListWrapper />
            </>
          }
        />
        <Route
          path='/purchase-order/supplier/add'
          element={
            <>
              <PageTitle breadcrumbs={addSupplierBreadcrumbs}>Add Supplier</PageTitle>
              <ProductCategoryEditWrapper />
            </>
          }
        />
        <Route
          path='/purchase-order/supplier/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addSupplierBreadcrumbs}>Edit Supplier</PageTitle>
              <ProductCategoryEditWrapper />
            </>
          }
        />
        <Route
          path='/purchase-order/supplier/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addSupplierBreadcrumbs}>Supplier Detail</PageTitle>
              <ProductCategoryEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/raw-material/purchase-order/supplier/list' />} />
      </Route>
    </Routes>
  )
}

export default RawMaterialSupplierPage
