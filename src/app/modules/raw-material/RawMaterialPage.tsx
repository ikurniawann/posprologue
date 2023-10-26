import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {RawMaterialListWrapper} from './raw-material-list/RawMaterialList'

const rawMaterialBreadCrumbs: Array<PageLink> = []

const addRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material',
    path: '/master-data/raw-material/list',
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

const RawMaterialPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='list'
          element={
            <>
              <PageTitle breadcrumbs={addRawMaterialBreadcrumbs}>Raw Material List</PageTitle>
              <RawMaterialListWrapper />
            </>
          }
        />
      </Route>
      <Route element={<Outlet />}>
        <Route
          path='add'
          element={
            <>
              <PageTitle breadcrumbs={addRawMaterialBreadcrumbs}>Add Raw Material</PageTitle>
            </>
          }
        />
      </Route>
      <Route element={<Outlet />}>
        <Route
          path='edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={rawMaterialBreadCrumbs}>Raw Material Edit</PageTitle>
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/master-data/raw-material/list' />} />
    </Routes>
  )
}

export default RawMaterialPage
