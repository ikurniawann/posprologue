import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ChartOfAccountListWrapper from './chart-of-account-list/ChartOfAccountList'
import ChartOfAccountWrapper from './chart-of-account-edit/ChartOfAccountForm'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance Of Accounting',
    path: '/finance-of-accounting/chart-of-account/list',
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
    title: 'Chart Of Account',
    path: '/finance-of-accounting/chart-of-account/list',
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
    title: ' Chart Of Account',
    path: '/finance-of-accounting/chart-of-account/list',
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

const ChartOfAccountPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/chart-of-account/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Chart Of Account List
              </PageTitle>
              <ChartOfAccountListWrapper />
            </>
          }
        />
        <Route
          path='/chart-of-account/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add  Employee</PageTitle>
              <ChartOfAccountWrapper />
            </>
          }
        />
        <Route
          path='/chart-of-account/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit  Employee</PageTitle>
              <ChartOfAccountWrapper />
            </>
          }
        />
        <Route
          path='/chart-of-account/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Chart Of Account Detail</PageTitle>
              <ChartOfAccountWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/chart-of-account/list' />} />
      </Route>
    </Routes>
  )
}

export default ChartOfAccountPage
