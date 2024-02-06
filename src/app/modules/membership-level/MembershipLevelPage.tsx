import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import MembershipLevelEditWrapper from './membership-level-edit/MembershipLevelEdit'
import MembershipLevelListWrapper from './membership-level-list/MembershipLevelList'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/crm/membership-level/list',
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
    path: '/crm/membership-level/list',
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
    title: 'Membership Level',
    path: '/crm/membership-level/list',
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

const MembershipLevelPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/membership-level/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Membership Level List
              </PageTitle>
              <MembershipLevelListWrapper />
            </>
          }
        />
        <Route
          path='/membership-level/add'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Add Membership Level</PageTitle>
              <MembershipLevelEditWrapper />
            </>
          }
        />
        <Route
          path='/membership-level/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Edit Membership Level</PageTitle>
              <MembershipLevelEditWrapper />
            </>
          }
        />
        <Route
          path='/membership-level/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addProductCategoriesBreadcrumbs}>Membership Level Detail</PageTitle>
              <MembershipLevelEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/crm/membership-level/list' />} />
      </Route>
    </Routes>
  )
}

export default MembershipLevelPage
