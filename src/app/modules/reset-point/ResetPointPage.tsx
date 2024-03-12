import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ResetPointEditWrapper from './reset-point-edit/ResetPointEdit'
import ResetPointListWrapper from './rsset-point-list/ResetPointList'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/crm/rule/reset-point/list',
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
    title: 'CRM',
    path: '/crm/rule/reset-point/list',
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
    title: 'Reset Point',
    path: '/crm/rule/reset-point/list',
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

const ResetPointPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/rule/reset-point/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Reset Point List
              </PageTitle>
              <ResetPointListWrapper />
            </>
          }
        />
        <Route
          path='/rule/reset-point/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Reset Point</PageTitle>
              <ResetPointEditWrapper />
            </>
          }
        />
        <Route
          path='/rule/reset-point/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Reset Point</PageTitle>
              <ResetPointEditWrapper />
            </>
          }
        />
        <Route
          path='/rule/reset-point/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Reset Point Detail</PageTitle>
              <ResetPointEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/crm/rule/reset-point/list' />} />
      </Route>
    </Routes>
  )
}

export default ResetPointPage
