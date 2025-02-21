import { PageLink, PageTitle } from '@/_metronic/layout/core'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import EditOutletWrapper from './outlet-edit/EditOutlet'
import OutletListWrapper from './outlet-list/OutletList'
import PrinterListWrapper from '../printer/printer-list/PrinterList'

const outletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Outlet',
    path: '/master-data/outlet/list',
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

const addOutletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Outlet List',
    path: '/master-data/outlet/list',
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
              <PageTitle breadcrumbs={outletBreadcrumbs}>Outlet List</PageTitle>
              <OutletListWrapper />
            </>
          }
        />
        <Route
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
        />
        <Route
          path='/printer/:id'
          element={
            <>
              <PageTitle breadcrumbs={addOutletBreadcrumbs}>Printer</PageTitle>
              <PrinterListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/master-data/outlet/list' />} />
      </Route>
    </Routes>
  )
}

export default OutletPage
