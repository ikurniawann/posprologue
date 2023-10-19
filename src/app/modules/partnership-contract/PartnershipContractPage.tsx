import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import PartnershipContractListWrapper from './partnership-contract-list/PartnershipContractList'
import EditPartnershipContractWrapper from './partnership-contract-edit/PartnershipContractEdit'

const partnershipContractBreadcrumbs: Array<PageLink> = [
  {
    title: 'Partnership Contract',
    path: '/master-data/outlet/partnership-contract/list',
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

const addPartnershipContractBreadcrumbs: Array<PageLink> = [
  {
    title: 'Partnership Contract',
    path: '/master-data/outlet/partnership-contract/list',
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

const PartnershipContractPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='partnership-contract/list'
          element={
            <>
              <PageTitle breadcrumbs={partnershipContractBreadcrumbs}>
                Partnership Contract List
              </PageTitle>
              <PartnershipContractListWrapper />
            </>
          }
        />
        <Route
          path='partnership-contract/add'
          element={
            <>
              <PageTitle breadcrumbs={addPartnershipContractBreadcrumbs}>
                Add Partnership Contract
              </PageTitle>
              <EditPartnershipContractWrapper />
            </>
          }
        />
        <Route
          path='partnership-contract/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addPartnershipContractBreadcrumbs}>
                Edit Partnership Contract
              </PageTitle>
              <EditPartnershipContractWrapper />
            </>
          }
        />
        <Route
          path='partnership-contract/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addPartnershipContractBreadcrumbs}>
                Partnership Contract Detail
              </PageTitle>
              <EditPartnershipContractWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/outlet/partnership-contract/list' />} />
      </Route>
    </Routes>
  )
}

export default PartnershipContractPage
