import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import SalesInvoiceListWrapper from './sales-invoice-list/SalesInvoiceList'
import SalesInvoiceEditWrapper from './sales-invoice-edit/SalesInvoiceEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance Of Accounting',
    path: '/finance-of-accounting/sales-invoice/list',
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
    title: 'Sales Invoice',
    path: '/finance-of-accounting/sales-invoice/list',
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
    title: ' Sales Invoice',
    path: '/finance-of-accounting/sales-invoice/list',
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

const SalesInvoicePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/sales-invoice/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Sales Invoice List
              </PageTitle>
              <SalesInvoiceListWrapper />
            </>
          }
        />
        <Route
          path='/sales-invoice/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add  Sales Employee</PageTitle>
              <SalesInvoiceEditWrapper />
            </>
          }
        />
        <Route
          path='/sales-invoice/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit  Sales Employee</PageTitle>
              <SalesInvoiceEditWrapper />
            </>
          }
        />
        <Route
          path='/sales-invoice/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Chart Of Account Detail</PageTitle>
              <SalesInvoiceEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/sales-invoice/list' />} />
      </Route>
    </Routes>
  )
}

export default SalesInvoicePage
