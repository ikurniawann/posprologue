import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import SalesInvoiceListWrapper from './sales-invoice-list/SalesInvoiceList'
import SalesInvoiceEditWrapper from './sales-invoice-edit/SalesInvoiceEdit'
import SalesInvoicePrintWrapper from './sales-invoice-print/SalesInvoicePrint'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Invoice',
    path: '/invoice/sales-invoice/list',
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
    path: '/invoice/sales-invoice/list',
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
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Sales invoice</PageTitle>
              <SalesInvoiceEditWrapper />
            </>
          }
        />
        <Route
          path='/sales-invoice/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Sales invoice</PageTitle>
              <SalesInvoiceEditWrapper />
            </>
          }
        />
        <Route
          path='/sales-invoice/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Sales Invoice Detail</PageTitle>
              <SalesInvoiceEditWrapper />
            </>
          }
        />
        <Route
          path='/sales-invoice/payment/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Payment Sales Invoice</PageTitle>
              <SalesInvoiceEditWrapper />
            </>
          }
        />
        <Route
          path='/sales-invoice/print/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Print Sales Invoice</PageTitle>
              <SalesInvoicePrintWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/invoice/sales-invoice/list' />} />
      </Route>
    </Routes>
  )
}

export default SalesInvoicePage
