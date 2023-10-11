import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import PurchaseOrderInvoiceListWrapper from './purchase-order-invoice-list/PurchaseOrderInvoiceList'
import PurchaseOrderInvoiceEditWrapper from './purchase-order-invoice-edit/PurchaseOrderInvoiceEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Finance Of Accounting',
    path: '/finance-of-accounting/purchase-order-invoice/list',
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
    title: 'Purchase Order Invoice',
    path: '/finance-of-accounting/purchase-order-invoice/list',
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
    title: ' Purchase Order Invoice',
    path: '/finance-of-accounting/purchase-order-invoice/list',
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

const PurchaseOrderInvoicePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/purchase-order-invoice/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Purchase Order Invoice List
              </PageTitle>
              <PurchaseOrderInvoiceListWrapper />
            </>
          }
        />
        <Route
          path='/purchase-order-invoice/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Purchase Order Invoice</PageTitle>
              <PurchaseOrderInvoiceEditWrapper />
            </>
          }
        />
        <Route
          path='/purchase-order-invoice/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Purchase Order Invoice</PageTitle>
              <PurchaseOrderInvoiceEditWrapper />
            </>
          }
        />
        <Route
          path='/purchase-order-invoice/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}> Chart Of Account Detail</PageTitle>
              <PurchaseOrderInvoiceEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/finance-of-accounting/purchase-order-invoice/list' />} />
      </Route>
    </Routes>
  )
}

export default PurchaseOrderInvoicePage
