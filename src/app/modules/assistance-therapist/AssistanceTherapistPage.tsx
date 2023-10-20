import { PageLink, PageTitle } from "@/_metronic/layout/core"
import { Navigate, Outlet, Route, Routes } from "react-router-dom"
import AssistanceTherapistListWrapper from "./assistance-therapist-list/AssistanceTherapistList"

const assistanceTherapistBreadcrumbs: Array<PageLink> = [
    {
      title: 'Perbantuan Therapist List',
      path: '/user-management/assistance-therapist/list',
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
  
  const addAssistanceTherapistBreadcrumbs: Array<PageLink> = [
    {
      title: 'Perbantuan Therapist List',
      path: '/user-management/assistance-therapist/list',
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
  
  const OutletPage = () => {
    return (
      <Routes>
        <Route element={<Outlet />}>
          <Route
            path='/list'
            element={
              <>
                <PageTitle breadcrumbs={[]}>
                  Perbantuan Therapist List
                </PageTitle>
                <AssistanceTherapistListWrapper />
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
          />
          <Route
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
          <Route index element={<Navigate to='/user-management/assistance-therapist/list' />} />
        </Route>
      </Routes>
    )
  }
  
  export default OutletPage
  