import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import RedeemPointHistoryListWrapper from './redeem-point-history-list/RedeemPointHistoryList'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/report/loyalti-point/redeem-point-history/list',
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
    title: 'Report',
    path: '/report/loyalti-point/redeem-point-history/list',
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
    title: 'Redeem Point History',
    path: '/report/loyalti-point/redeem-point-history/list',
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

const RedeemPointHistoryPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/loyalti-point/redeem-point-history/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Redeem Point History List
              </PageTitle>
              <RedeemPointHistoryListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/report/loyalti-point/redeem-point-history/list' />} />
      </Route>
    </Routes>
  )
}

export default RedeemPointHistoryPage
