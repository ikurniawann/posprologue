import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import VoucherListWrapper from './voucher-list/VoucherList'
import VoucherEditWrapper from './voucher-edit/VoucherEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/crm/voucher/list',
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
    title: 'CRM',
    path: '/crm/voucher/list',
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
    title: 'Voucher List',
    path: '/crm/voucher/list',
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

const VoucherPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/voucher/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Voucher List
              </PageTitle>
              <VoucherListWrapper />
            </>
          }
        />
        <Route
          path='/voucher/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Voucher</PageTitle>
              <VoucherEditWrapper />
            </>
          }
        />
        <Route
          path='/voucher/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Voucher</PageTitle>
              <VoucherEditWrapper />
            </>
          }
        />
        <Route
          path='/voucher/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Voucher Detail</PageTitle>
              <VoucherEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/crm/voucher/list' />} />
      </Route>
    </Routes>
  )
}

export default VoucherPage
