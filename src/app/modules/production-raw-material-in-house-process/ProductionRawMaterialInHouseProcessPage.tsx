import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {ProductionRawMaterialInHouseProcessList} from './production-raw-material-in-house-process-list/ProductionRawMaterialInHouseProcessList'
import ProductionRawMaterialInHouseProcessDetailWrapper from './production-raw-material-in-house-process-detail/ProductionRawMaterialInHouseProcessDetail'
import ProductionRawMaterialInHouseProcessAddWrapper from './production-raw-material-in-house-process-add/ProductionRawMaterialInHouseProcessAdd'

const productionRawMaterialInHouseProcessBreadcrumbs: Array<PageLink> = [
  {
    title: 'Productions In House Raw Material Process',
    path: '/raw-material/production-raw-material-in-house-process/list',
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

const addProcutionRawMaterialInHouseProcess: Array<PageLink> = [
  {
    title: 'Productions In House Raw Material Process',
    path: '/raw-material/production-raw-material-in-house-process/list',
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

const ProductionRawMaterialInHouseProcessPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/production-raw-material-in-house-process/list'
          element={
            <>
              <PageTitle breadcrumbs={productionRawMaterialInHouseProcessBreadcrumbs}>
                Production In House Raw Material Process List
              </PageTitle>
              <ProductionRawMaterialInHouseProcessList />
            </>
          }
        />
        <Route
          path='/production-raw-material-in-house-process/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={productionRawMaterialInHouseProcessBreadcrumbs}>
                Production In House Raw Material Process List
              </PageTitle>
              <ProductionRawMaterialInHouseProcessDetailWrapper />
            </>
          }
        />
        <Route
          path='/production-raw-material-in-house-process/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={productionRawMaterialInHouseProcessBreadcrumbs}>
                Production In House Raw Material Process List
              </PageTitle>
              <ProductionRawMaterialInHouseProcessDetailWrapper />
            </>
          }
        />
        <Route
          path='/production-raw-material-in-house-process/add/:parent_id/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProcutionRawMaterialInHouseProcess}>
                Production In House Raw Material Process Add
              </PageTitle>
              <ProductionRawMaterialInHouseProcessAddWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/production-raw-material-in-house-process/list' />} />
      </Route>
    </Routes>
  )
}

export default ProductionRawMaterialInHouseProcessPage
