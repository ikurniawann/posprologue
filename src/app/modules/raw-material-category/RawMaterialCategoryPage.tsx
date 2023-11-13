import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {RawMaterialCategoryListWrapper} from './raw-material-category-list/RawMaterialCategoryList'
import RawMaterialCategoryDetailWrapper from './raw-material-category-detail/RawMaterialCategoryDetail'

const rawMaterialBreadCrumbs: Array<PageLink> = [
  {
    title: 'Raw Material',
    path: '/master-data/raw-material/category/list',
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

const addRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material',
    path: '/master-data/raw-material/category/list',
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
    title: 'Raw Material Category List',
    path: '/master-data/raw-material/category/list',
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

const RawMaterialPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='category/list'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialBreadCrumbs}>Raw Material Category List</PageTitle>
              <RawMaterialCategoryListWrapper />
            </>
          }
        />
      </Route>
      <Route element={<Outlet />}>
        <Route
          path='category/add'
          element={
            <>
              <PageTitle breadcrumbs={addRawMaterialBreadcrumbs}>
                Add Raw Material Category
              </PageTitle>
              <RawMaterialCategoryDetailWrapper />
            </>
          }
        />
      </Route>
      <Route element={<Outlet />}>
        <Route
          path='category/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addRawMaterialBreadcrumbs}>
                Edit Raw Material Category
              </PageTitle>
              <RawMaterialCategoryDetailWrapper />
            </>
          }
        />
      </Route>
      <Route element={<Outlet />}>
        <Route
          path='category/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addRawMaterialBreadcrumbs}>
                View Raw Material Category
              </PageTitle>
              <RawMaterialCategoryDetailWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/master-data/raw-material/category/list' />} />
    </Routes>
  )
}

export default RawMaterialPage
