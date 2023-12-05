import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import ApprovalConfigurationListWrapper from './approval-configuration-list/ApprovalConfigurationList'
import ApprovalConfigurationWrapper from './approval-configuration-edit/ApprovalConfigurationForm'

const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Approval Configuration',
    path: '/apps/user-management/approval-configuration/list',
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
    title: 'Approval Configuration',
    path: '/apps/user-management/approval-configuration/list',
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
    title: 'Approval Configuration',
    path: '/apps/user-management/approval-configuration/list',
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

const ApprovalConfigurationPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/approval-configuration/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Approval Configuration List
              </PageTitle>
              <ApprovalConfigurationListWrapper />
            </>
          }
        />
        <Route
          path='/approval-configuration/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>
                Add Approval Configuration
              </PageTitle>
              <ApprovalConfigurationWrapper />
            </>
          }
        />
        <Route
          path='/approval-configuration/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>
                Edit Approval Configuration
              </PageTitle>
              <ApprovalConfigurationWrapper />
            </>
          }
        />
        <Route
          path='/approval-configuration/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>
                {' '}
                Approval Configuration Detail
              </PageTitle>
              <ApprovalConfigurationWrapper />
            </>
          }
        />
        <Route
          index
          element={<Navigate to='/apps/user-management/approval-configuration/list' />}
        />
      </Route>
    </Routes>
  )
}

export default ApprovalConfigurationPage
