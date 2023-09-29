import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {PageLink, PageTitle} from '../../../_metronic/layout/core'
import {PartnerEditWrapper} from './partners-edit/PartnerEdit'
import {PartnerListWrapper} from './partners-list/PartnerList'
import { PartnerAddWrapper } from './partners-add/PartnerAdd'
import { PartnerDetailWrapper } from './partners-detail/PartnerDetail'

const usersBreadcrumbs: Array<PageLink> = [
  {
    title: 'Partners Organization',
    path: '/apps/partner-organization/partners',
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

const PartnerOrganizationPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='partners'
          element={
            <>
              <PageTitle>Partner Organization list</PageTitle>
              <PartnerListWrapper />
            </>
          }
        />
        <Route
          path='partners/partner-add'
          element={
            <>
              <PageTitle breadcrumbs={usersBreadcrumbs}>Partner Organizer Add</PageTitle>
              <PartnerAddWrapper />
            </>
          }
        />
        <Route
          path='partners/partner-detail'
          element={
            <>
              <PageTitle breadcrumbs={usersBreadcrumbs}>Partner Organizer Detail</PageTitle>
              <PartnerDetailWrapper />
            </>
          }
        />
        <Route
          path='partners/partner-edit'
          element={
            <>
              <PageTitle breadcrumbs={usersBreadcrumbs}>Partner Organizer Edit</PageTitle>
              <PartnerEditWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/apps/partner-organization/partners' />} />
    </Routes>
  )
}

export default PartnerOrganizationPage
