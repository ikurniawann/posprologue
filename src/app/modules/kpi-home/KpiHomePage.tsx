import { PageLink, PageTitle } from '@/_metronic/layout/core'
import KpiDetailTherapistWrapper from '@/app/modules/kpi-home/kpi-employee-detail/KpiDetailTherapist'
import KpiEmployeeListWrapper from '@/app/modules/kpi-home/kpi-employee-list/KpiEmployeeList'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Report',
    path: '/apps/KPI/kpi-employee/list',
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
    path: '/apps/KPI/kpi-employee/list',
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
    title: ' KPI Employee List',
    path: '/apps/KPI/kpi-employee/list',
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

const KpiEmployeePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/kpi-employee/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                KPI Employee List
              </PageTitle>
              <KpiEmployeeListWrapper />
            </>
          }
        />
        <Route
          path='/kpi-employee/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> KPI Employee Detail</PageTitle>
              <KpiDetailTherapistWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/apps/kpi-employee/list' />} />
      </Route>
    </Routes>
  )
}

export default KpiEmployeePage
