import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import PartnershipContractListWrapper from './partnership-contract-list/PartnershipContractList'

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
        {/* <Route
            path='/add'
            element={
              <>
                <PageTitle breadcrumbs={addOutletBreadcrumbs}>Add Outlet</PageTitle>
                <EditOutletWrapper />
              </>
            }
          /> */}
        {/* <Route
            path='/edit/:id'
            element={
              <>
                <PageTitle breadcrumbs={addOutletBreadcrumbs}>Edit Outlet</PageTitle>
                <EditOutletWrapper />
              </>
            }
          />
          <Route
            path='/detail/:id'
            element={
              <>
                <PageTitle breadcrumbs={addOutletBreadcrumbs}>Outlet Detail</PageTitle>
                <EditOutletWrapper />
              </>
            }
          /> */}
        <Route index element={<Navigate to='/master-data/outlet/partnership-contract/list' />} />
      </Route>
    </Routes>
  )
}

export default PartnershipContractPage
