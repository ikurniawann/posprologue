import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { ProductionRawMaterialInHouseList } from './production-raw-material-in-house-list/ProductionRawMaterialInHouseList'
import ProductionRawMaterialInHouseEditWrapper from './production-raw-material-in-house-edit/ProductionRawMaterialInHouseEdit'
// import ProductCategoryEditWrapper from './product-category-edit/ProductCategoryEdit'
// import {ProductCategoryListWrapper} from './product-category-list/ProductCategoryList'

const productionRawMaterialInHouseBreadcrumbs: Array<PageLink> = [
  {
    title: 'Production Raw Material In House',
    path: '/raw-material/production-raw-material-in-house/list',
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
    title: 'Production Raw Material In House ',
    path: '/raw-material/production-raw-material-in-house/list',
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

const addProductionRawMaterialInHouseBreadcrumbs: Array<PageLink> = [
  {
    title: 'Production Raw Material In House',
    path: '/raw-material/production-raw-material-in-house/list',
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
    title: 'Production Raw Material In House List',
    path: '/raw-material/production-raw-material-in-house/list',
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

const ProductionRawMaterialInHousePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/production-raw-material-in-house/list'
          element={
            <>
              <PageTitle breadcrumbs={productionRawMaterialInHouseBreadcrumbs}>
                Production Raw Material In House List
              </PageTitle>
              <ProductionRawMaterialInHouseList />
            </>
          }
        />
        <Route
          path='/production-raw-material-in-house/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductionRawMaterialInHouseBreadcrumbs}>
                Add Production Raw Material In House
              </PageTitle>
              <ProductionRawMaterialInHouseEditWrapper />
            </>
          }
        />
        <Route
          path='/production-raw-material-in-house/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductionRawMaterialInHouseBreadcrumbs}>
                Edit Production Raw Material In House
              </PageTitle>
              <ProductionRawMaterialInHouseEditWrapper />
            </>
          }
        />
        <Route
          path='/production-raw-material-in-house/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductionRawMaterialInHouseBreadcrumbs}>
                Detail Production Raw Material In House
              </PageTitle>
              <ProductionRawMaterialInHouseEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/production-raw-material-in-house/list' />} />
      </Route>
    </Routes>
  )
}

export default ProductionRawMaterialInHousePage
