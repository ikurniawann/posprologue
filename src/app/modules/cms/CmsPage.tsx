import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import CmsListWrapper from './cms-list/CmsList'
import CmsEditWrapper from './cms-edit/CmsEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Human Resource',
    path: '/sales-marketing/cms/list',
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
    title: 'Human Resource',
    path: '/master-data/cms/list',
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
    title: ' Cms',
    path: '/master-data/cms/list',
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

const CmsPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/cms/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Cms List
              </PageTitle>
              <CmsListWrapper />
            </>
          }
        />
        <Route
          path='/cms/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add  Cms</PageTitle>
              <CmsEditWrapper />
            </>
          }
        />
        <Route
          path='/cms/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit  Cms</PageTitle>
              <CmsEditWrapper />
            </>
          }
        />
        <Route
          path='/cms/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Cms Detail</PageTitle>
              <CmsEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/sales-marketing/cms/list' />} />
      </Route>
    </Routes>
  )
}

export default CmsPage
