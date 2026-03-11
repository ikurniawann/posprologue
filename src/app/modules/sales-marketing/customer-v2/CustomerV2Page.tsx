import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {CustomerListV2} from './customer-list/CustomerListV2'
import {CustomerDetailV2} from './customer-detail/CustomerDetailV2'
import {CustomerTopupV2} from './customer-topup/CustomerTopupV2'

const listBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/sales-marketing/customer/list',
    isSeparator: false,
    isActive: false,
  },
  {title: '', path: '', isSeparator: true, isActive: false},
]

const detailBreadcrumbs: Array<PageLink> = [
  {title: 'CRM', path: '/sales-marketing/customer/list', isSeparator: false, isActive: false},
  {title: '', path: '', isSeparator: true, isActive: false},
  {title: 'Customer', path: '/sales-marketing/customer/list', isSeparator: false, isActive: false},
  {title: '', path: '', isSeparator: true, isActive: false},
]

const CustomerV2Page = () => (
  <Routes>
    <Route element={<Outlet />}>
      <Route
        path='customer/list'
        element={
          <>
            <PageTitle breadcrumbs={listBreadcrumbs}>Customers</PageTitle>
            <CustomerListV2 />
          </>
        }
      />
      <Route
        path='customer/detail/:id'
        element={
          <>
            <PageTitle breadcrumbs={detailBreadcrumbs}>Customer Detail</PageTitle>
            <CustomerDetailV2 />
          </>
        }
      />
      <Route
        path='customer/edit/:id'
        element={
          <>
            <PageTitle breadcrumbs={detailBreadcrumbs}>Edit Customer</PageTitle>
            <CustomerDetailV2 />
          </>
        }
      />
      <Route
        path='customer/topup/:id'
        element={
          <>
            <PageTitle breadcrumbs={detailBreadcrumbs}>Topup</PageTitle>
            <CustomerTopupV2 />
          </>
        }
      />
      <Route index element={<Navigate to='/sales-marketing/customer/list' />} />
    </Route>
  </Routes>
)

export default CustomerV2Page
