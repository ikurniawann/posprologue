import {PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {PurchaseOrderAdd} from './purchase-order-add/PurchaseOrderAdd'
import {PurchaseOrderList} from './purchase-order-list/PurchaseOrderList'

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
    title: 'Purchase Order Raw Material List',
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
              <PurchaseOrderList />
            </>
          }
        />
        <Route
          path='purchase-order/add'
          element={
            <>
              <PageTitle breadcrumbs={addPurchaseOrderBreadcrumbs}>Add Purchase Order</PageTitle>
              <PurchaseOrderAdd />
            </>
          }
        />
        <Route
          path='purchase-order/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addPurchaseOrderBreadcrumbs}>Purchase Order Detail</PageTitle>
              <PurchaseOrderAdd />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/master-data/raw-material/purchase-order/list' />} />
    </Routes>
  )
}

export default PurchaseOrderPage
