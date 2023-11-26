import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ChartOfAccountListWrapper from './chart-of-account-list/ChartOfAccountList'
import ChartOfAccountEdit from './chart-of-account-edit/components/ChartOfAccountForm'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance & Accounting',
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
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Chart Of Account</PageTitle>
              <ChartOfAccountEdit />
            </>
          }
        />
        <Route
          path='/chart-of-account/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Chart Of Account</PageTitle>
              <ChartOfAccountEdit />
            </>
          }
        />
        <Route
          path='/chart-of-account/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Chart Of Account Detail</PageTitle>
              <ChartOfAccountEdit />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/chart-of-account/list' />} />
      </Route>
    </Routes>
  )
}

export default ChartOfAccountPage
