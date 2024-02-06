import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import RedeemPointEditWrapper from './redeem-point-edit/RedeemPointEdit'
import RedeemPointListWrapper from './redeem-point-list/RedeemPointList'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/crm/rule/redeem-point/list',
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
    path: '/crm/rule/redeem-point/list',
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
    title: 'Redeem Point',
    path: '/crm/rule/redeem-point/list',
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

const RedeemPointPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/rule/redeem-point/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Redeem Point List
              </PageTitle>
              <RedeemPointListWrapper />
            </>
          }
        />
        <Route
          path='/rule/redeem-point/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Redeem Point</PageTitle>
              <RedeemPointEditWrapper />
            </>
          }
        />
        <Route
          path='/rule/redeem-point/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Redeem Point</PageTitle>
              <RedeemPointEditWrapper />
            </>
          }
        />
        <Route
          path='/rule/redeem-point/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Redeem Point Detail</PageTitle>
              <RedeemPointEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/crm/rule/redeem-point/list' />} />
      </Route>
    </Routes>
  )
}

export default RedeemPointPage
