import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ResetPointWrapper from './reset-point-edit/ResetPointEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/crm/rule/reset-point',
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
          path='/rule/reset-point'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Reset Point
              </PageTitle>
              <ResetPointWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/crm/rule/reset-point' />} />
      </Route>
    </Routes>
  )
}

export default ResetPointPage
