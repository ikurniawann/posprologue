import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import CustomerListWrapper from './customer-list/CustomerList'
import CustomerEditWrapper from './customer-edit/CustomerEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Human Resource',
    path: '/sales-marketing/customer/list',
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
    title: 'Sales Marketing',
    path: '/sales-marketing/customer/list',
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
    title: 'Customer',
    path: '/sales-marketing/customer/list',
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

const CustomerPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/customer/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Customer List
              </PageTitle>
              <CustomerListWrapper />
            </>
          }
        />
        <Route
          path='/customer/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add  Customer</PageTitle>
              <CustomerEditWrapper />
            </>
          }
        />
        <Route
          path='/customer/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit  Customer</PageTitle>
              <CustomerEditWrapper />
            </>
          }
        />
        <Route
          path='/customer/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Customer Detail</PageTitle>
              <CustomerEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/sales-marketing/customer/list' />} />
      </Route>
    </Routes>
  )
}

export default CustomerPage
