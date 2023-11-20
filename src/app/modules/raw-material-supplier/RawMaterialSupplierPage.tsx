import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import RawMaterialSupplierEditWrapper from './raw-material-supplier-edit/RawMaterialSupplierEdit'
import { RawMaterialSupplierListWrapper } from './raw-material_supplier-list/RawMaterialSupplierList'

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
              <PageTitle breadcrumbs={[]}>Supplier List</PageTitle>
              <RawMaterialSupplierListWrapper />
            </>
          }
        />
        <Route
          path='/purchase-order/supplier/add'
          element={
            <>
              <PageTitle breadcrumbs={addSupplierBreadcrumbs}>Add Supplier</PageTitle>
              <RawMaterialSupplierEditWrapper />
            </>
          }
        />
        <Route
          path='/purchase-order/supplier/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addSupplierBreadcrumbs}>Edit Supplier</PageTitle>
              <RawMaterialSupplierEditWrapper />
            </>
          }
        />
        <Route
          path='/purchase-order/supplier/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addSupplierBreadcrumbs}>Supplier Detail</PageTitle>
              <RawMaterialSupplierEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/raw-material/purchase-order/supplier/list' />} />
      </Route>
    </Routes>
  )
}

export default RawMaterialSupplierPage
