import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {InHouseRawMaterialList} from './in-house-raw-material-list/InHouseRawMaterialList'
import InHouseRawMaterialEditWrapper from './in-house-raw-material-edit/InHouseRawMaterialEdit'
// import ProductCategoryEditWrapper from './product-category-edit/ProductCategoryEdit'
// import {ProductCategoryListWrapper} from './product-category-list/ProductCategoryList'

const productionRawMaterialInHouseBreadcrumbs: Array<PageLink> = [
  {
    title: 'In House Raw Material',
    path: '/raw-material/in-house-raw-material/list',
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
    title: 'In House Raw Material ',
    path: '/raw-material/in-house-raw-material/list',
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

const addInHouseRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'In House Raw Material',
    path: '/raw-material/in-house-raw-material/list',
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
    title: 'In House Raw Material List',
    path: '/raw-material/in-house-raw-material/list',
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

const InHouseRawMaterialPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/in-house-raw-material/list'
          element={
            <>
              <PageTitle breadcrumbs={productionRawMaterialInHouseBreadcrumbs}>
                In House Raw Material List
              </PageTitle>
              <InHouseRawMaterialList />
            </>
          }
        />
        <Route
          path='/in-house-raw-material/add'
          element={
            <>
              <PageTitle breadcrumbs={addInHouseRawMaterialBreadcrumbs}>
                Add In House Raw Material
              </PageTitle>
              <InHouseRawMaterialEditWrapper />
            </>
          }
        />
        <Route
          path='/in-house-raw-material/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addInHouseRawMaterialBreadcrumbs}>
                Edit In House Raw Material
              </PageTitle>
              <InHouseRawMaterialEditWrapper />
            </>
          }
        />
        <Route
          path='/in-house-raw-material/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addInHouseRawMaterialBreadcrumbs}>
                Detail In House Raw Material
              </PageTitle>
              <InHouseRawMaterialEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/in-house-raw-material/list' />} />
      </Route>
    </Routes>
  )
}

export default InHouseRawMaterialPage
