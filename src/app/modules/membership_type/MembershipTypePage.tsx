import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import VoucherListWrapper from './membership_type-list/MembershipTypeList'
import VoucherEditWrapper from './membership_type-edit/MembershipTypeEdit'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/crm/membership-type/list',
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
    path: '/crm/membership-type/list',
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
    title: 'Membership Type List',
    path: '/crm/membership-type/list',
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

const MembershipTypePage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/membership-type/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Membership Type List
              </PageTitle>
              <VoucherListWrapper />
            </>
          }
        />
        <Route
          path='/membership-type/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Membership Type</PageTitle>
              <VoucherEditWrapper />
            </>
          }
        />
        <Route
          path='/membership-type/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Membership Type</PageTitle>
              <VoucherEditWrapper />
            </>
          }
        />
        <Route
          path='/membership-type/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Membership Type Detail</PageTitle>
              <VoucherEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/crm/membership-type/list' />} />
      </Route>
    </Routes>
  )
}

export default MembershipTypePage
