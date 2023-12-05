import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import MappingOutletPicListWrapper from './mapping-outlet-pic-list/MappingOutletPicList'
import MappingOutletPicEditWrapper from './mapping-outlet-pic-edit/MappingOutletPicEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Mapping Outlet PIC',
    path: '/user-management/mapping-outlet-pic/list',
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
    title: 'Mapping Outlet PIC',
    path: '/user-management/mapping-outlet-pic/list',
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
    title: 'Mapping Outlet PIC',
    path: '/user-management/mapping-outlet-pic/list',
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

const MappingOutletPicPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/mapping-outlet-pic/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Mapping Outlet PIC List
              </PageTitle>
              <MappingOutletPicListWrapper />
            </>
          }
        />
        <Route
          path='/mapping-outlet-pic/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>
                Add Mapping Outlet PIC
              </PageTitle>
              <MappingOutletPicEditWrapper />
            </>
          }
        />
        <Route
          path='/mapping-outlet-pic/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>
                Edit Mapping Outlet PIC
              </PageTitle>
              <MappingOutletPicEditWrapper />
            </>
          }
        />
        <Route
          path='/mapping-outlet-pic/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>
                Mapping Outlet PIC Detail
              </PageTitle>
              <MappingOutletPicEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/user-management/mapping-outlet-pic/list' />} />
      </Route>
    </Routes>
  )
}

export default MappingOutletPicPage
