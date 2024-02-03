import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import VoucherListWrapper from './voucher-category-list/VoucherCategoryList'
import VoucherEditWrapper from './voucher-category-edit/VoucherCategoryEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/crm/voucher/category/list',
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
    path: '/crm/voucher/category/list',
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
    title: 'Category Voucher List',
    path: '/crm/voucher/category/list',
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

const VoucherCategoryPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/voucher/category/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Category Voucher List
              </PageTitle>
              <VoucherListWrapper />
            </>
          }
        />
        <Route
          path='/voucher/category/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Category Voucher</PageTitle>
              <VoucherEditWrapper />
            </>
          }
        />
        <Route
          path='/voucher/category/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Category Voucher</PageTitle>
              <VoucherEditWrapper />
            </>
          }
        />
        <Route
          path='/voucher/category/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Category Voucher Detail</PageTitle>
              <VoucherEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/crm/voucher/category/list' />} />
      </Route>
    </Routes>
  )
}

export default VoucherCategoryPage
