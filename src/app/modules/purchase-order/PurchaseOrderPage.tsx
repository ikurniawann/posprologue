import {PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {PurchaseOrderAddWrapper} from './purchase-order-add/PurchaseOrderAdd'
import {PurchaseOrderListWrapper} from './purchase-order-list/PurchaseOrderList'

const purchaseOrderBreadcrumbs = [
  {
    title: 'Purchase Order Raw Material',
    path: '#',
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

const addPurchaseOrderBreadcrumbs = [
  {
    title: 'Purchase Order Raw Material',
    path: '/raw-material/purchase-order/list',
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
    title: 'Purchase Order Raw Material List',
    path: '/raw-material/purchase-order/list',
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

const PurchaseOrderPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='purchase-order/list'
          element={
            <>
              <PageTitle breadcrumbs={purchaseOrderBreadcrumbs}>
                Purchase Order Raw Material List
              </PageTitle>
              <PurchaseOrderListWrapper />
            </>
          }
        />
        <Route
          path='purchase-order/add'
          element={
            <>
              <PageTitle breadcrumbs={addPurchaseOrderBreadcrumbs}>Add Purchase Order</PageTitle>
              <PurchaseOrderAddWrapper />
            </>
          }
        />
        <Route
          path='purchase-order/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addPurchaseOrderBreadcrumbs}>Purchase Order Detail</PageTitle>
              <PurchaseOrderAddWrapper />
            </>
          }
        />
        <Route
          path='purchase-order/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addPurchaseOrderBreadcrumbs}>Edit Purchase Order</PageTitle>
              <PurchaseOrderAddWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/raw-material/purchase-order/list' />} />
    </Routes>
  )
}

export default PurchaseOrderPage
