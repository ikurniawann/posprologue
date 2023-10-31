import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import AttendanceReportListWrapper from './AttendanceReportList'

const attendanceReportBreadcrumbs: Array<PageLink> = [
  {
    title: 'Attendance',
    path: '/human-resources/attendance/list',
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
          path='attendance/list'
          element={
            <>
              <PageTitle breadcrumbs={[]}>Attendance</PageTitle>
              <AttendanceReportListWrapper />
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
        <Route index element={<Navigate to='/human-resources/attendance/list' />} />
      </Route>
    </Routes>
  )
}

export default OutletPage
