import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {RawMaterialStockOpnameListWrapper} from './raw-material-stock-opname-list/RawMaterialStockOpnameList'
import RawMaterialStockOpnameDetailWrapper from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/RawMaterialStockOpnameDetail'
import {RawMaterialStockOpnameApprovalListWrapper} from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-approval-list/RawMaterialStockOpnameApprovalList'
import {StoreRequestApprovalAddWrapper} from './raw-materal-stock-approval-detail/StoreRequestApprovalAdd'

const rawMaterialStockBreadcrumbs: Array<PageLink> = [
  {
    title: 'Stock Raw Material',
    path: '/raw-material/stock-raw-material/stock-opname',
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

const RawMaterialStockOpnameOpnamePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/stock-raw-material/stock-opname'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialStockBreadcrumbs}>Stock Opname</PageTitle>
              <RawMaterialStockOpnameListWrapper />
            </>
          }
        />
        <Route
          path='/stock-raw-material/stock-opname/add'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialStockBreadcrumbs}>Add Stock Opname</PageTitle>
              <RawMaterialStockOpnameDetailWrapper />
            </>
          }
        />
        <Route
          path='/stock-raw-material/stock-opname/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialStockBreadcrumbs}>Edit Stock Opname</PageTitle>
              <RawMaterialStockOpnameDetailWrapper />
            </>
          }
        />
        <Route
          path='/stock-raw-material/stock-opname/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialStockBreadcrumbs}>View Stock Opname</PageTitle>
              <RawMaterialStockOpnameDetailWrapper />
            </>
          }
        />
        <Route
          path='/stock-raw-material/approval/list'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialStockBreadcrumbs}>Stock Opname Approval</PageTitle>
              <RawMaterialStockOpnameApprovalListWrapper />
            </>
          }
        />
        {/* <Route
          path='/stock-raw-material/approval/add'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialStockBreadcrumbs}>
                Add Approval Stock Opname Raw Material
              </PageTitle>
              <StoreRequestApprovalAddWrapper />
            </>
          }
        /> */}
        <Route
          path='/stock-raw-material/approval/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialStockBreadcrumbs}>
                Approval Stock Opname Raw Material Detail
              </PageTitle>
              <StoreRequestApprovalAddWrapper />
            </>
          }
        />
        {/* <Route
          path='/stock-raw-material/approval/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialStockBreadcrumbs}>
                Edit Approval Stock Opname Raw Material
              </PageTitle>
              <StoreRequestApprovalAddWrapper />
            </>
          }
        /> */}
        <Route index element={<Navigate to='/raw-material/stock-raw-material/stock-opname' />} />
      </Route>
    </Routes>
  )
}

export default RawMaterialStockOpnameOpnamePage
