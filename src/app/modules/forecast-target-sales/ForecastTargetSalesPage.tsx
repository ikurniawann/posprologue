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
    title: 'Forecast & Target Sales Configuration',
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
  {
    title: ' Forecast & Target Sales Configuration',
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
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Forecast & Target Sales Configuration List
              </PageTitle>
              <ForecastTargetSalesListWrapper />
            </>
          }
        />
        <Route
          path='/forecast-target-sales/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Forecast & Target Sales Configuration</PageTitle>
              <ForecastTargetSalesEditWrapper />
            </>
          }
        />
        <Route
          path='/forecast-target-sales/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Forecast & Target Sales Configuration</PageTitle>
              <ForecastTargetSalesEditWrapper />
            </>
          }
        />
        <Route
          path='/forecast-target-sales/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Forecast & Target Sales Configuration Detail</PageTitle>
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
