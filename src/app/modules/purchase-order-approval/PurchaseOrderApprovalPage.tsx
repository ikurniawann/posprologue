import {PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {PurchaseOrderAdd} from './purchase-order-add/PurchaseOrderAdd'
import {PurchaseOrderList} from './purchase-order-list/PurchaseOrderList'

const purchaseOrderBreadcrumbs = [
  {
    title: 'Approval Purchase Order Raw Material',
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
    title: 'Approval Purchase Order Raw Material',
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
    title: 'Approval Purchase Order Raw Material List',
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

const PurchaseOrderApprovalPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='purchase-order/approval/list'
          element={
            <>
              <PageTitle breadcrumbs={purchaseOrderBreadcrumbs}>
                Approval Purchase Order Raw Material List
              </PageTitle>
              <PurchaseOrderList />
            </>
          }
        />
        <Route
          path='purchase-order/approval/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addPurchaseOrderBreadcrumbs}>
                Approval Purchase Order
              </PageTitle>
              <PurchaseOrderAdd />
            </>
          }
        />
      </Route>
      <Route
        index
        element={<Navigate to='/master-data/raw-material/purchase-order/approval/list' />}
      />
    </Routes>
  )
}

export default PurchaseOrderApprovalPage
