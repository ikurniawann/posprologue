import {PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {PurchaseOrderDetailWrapper} from './purchase-order-add/PurchaseOrderAdd'
import {PurchaseOrderListWrapper} from './purchase-order-list/PurchaseOrderList'

const purchaseOrderBreadcrumbs = [
  {
    title: 'Receive Purchase Order Raw Material',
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
    title: 'Receive Purchase Order Raw Material',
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
  {
    title: 'Receive Purchase Order Raw Material List',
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

const PurchaseOrderReceivePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='purchase-order/receive/list'
          element={
            <>
              <PageTitle breadcrumbs={purchaseOrderBreadcrumbs}>
                Receive Purchase Order Raw Material List
              </PageTitle>
              <PurchaseOrderListWrapper />
            </>
          }
        />
        <Route
          path='purchase-order/receive/add'
          element={
            <>
              <PageTitle breadcrumbs={addPurchaseOrderBreadcrumbs}>
                Add Receive Purchase Order
              </PageTitle>
              <PurchaseOrderDetailWrapper />
            </>
          }
        />
        <Route
          path='purchase-order/receive/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addPurchaseOrderBreadcrumbs}>
                Receive Purchase Order Detail
              </PageTitle>
              <PurchaseOrderDetailWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/raw-material/purchase-order/receive/list' />} />
    </Routes>
  )
}

export default PurchaseOrderReceivePage
