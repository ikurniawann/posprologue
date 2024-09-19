import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ForecastTargetSalesListWrapper from './forecast-target-sales-list/ForecastTargetSalesList'
import ForecastTargetSalesEditWrapper from './forecast-target-sales-edit/ForecastTargetSalesEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Sales Marketing',
    path: '/sales-marketing/forecast-target-sales/list',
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
    title: 'Target Configuration',
    path: '/sales-marketing/forecast-target-sales/list',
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

const ForecastTargetSalesPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/forecast-target-sales/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>Target Configuration</PageTitle>
              <ForecastTargetSalesListWrapper />
            </>
          }
        />
        <Route
          path='/forecast-target-sales/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Target Config</PageTitle>
              <ForecastTargetSalesEditWrapper />
            </>
          }
        />
        <Route
          path='/forecast-target-sales/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>
                Edit Target Config
              </PageTitle>
              <ForecastTargetSalesEditWrapper />
            </>
          }
        />
        <Route
          path='/forecast-target-sales/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>
                Target Configuration Detail
              </PageTitle>
              <ForecastTargetSalesEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/sales-marketing/forecast-target-sales/list' />} />
      </Route>
    </Routes>
  )
}

export default ForecastTargetSalesPage
