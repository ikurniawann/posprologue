import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { BmoRawMaterialList } from './bmo-raw-material-list/BmoRawMaterialList'
import BmoRawMaterialEditWrapper from './bmo-raw-material-edit/BmoRawMaterialEdit'
// import ProductCategoryEditWrapper from './product-category-edit/ProductCategoryEdit'
// import {ProductCategoryListWrapper} from './product-category-list/ProductCategoryList'

const bmoRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material Bill of Material',
    path: '/raw-material/bill-of-material/list',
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

const addBmoRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material Bill of Material',
    path: '/raw-material/bill-of-material/list',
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
    title: 'Raw Material Bill of Material List',
    path: '/raw-material/bill-of-material/list',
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

const BmoRawMaterialPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/bill-of-material/list'
          element={
            <>
              <PageTitle breadcrumbs={bmoRawMaterialBreadcrumbs}>
                Raw Material Bill of Material List
              </PageTitle>
              <BmoRawMaterialList />
            </>
          }
        />
        <Route
          path='/bill-of-material/add'
          element={
            <>
              <PageTitle breadcrumbs={addBmoRawMaterialBreadcrumbs}>
                Add Raw Material Bill of Material (Americano)
              </PageTitle>
              <BmoRawMaterialEditWrapper />
            </>
          }
        />
        <Route
          path='/bill-of-material/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addBmoRawMaterialBreadcrumbs}>
                Edit Product Bill of Material
              </PageTitle>
              <BmoRawMaterialEditWrapper />
            </>
          }
        />
        <Route
          path='/bill-of-material/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addBmoRawMaterialBreadcrumbs}>
                Detail Raw Material Bill of Material
              </PageTitle>
              <BmoRawMaterialEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/bill-of-material/list' />} />
      </Route>
    </Routes>
  )
}

export default BmoRawMaterialPage
