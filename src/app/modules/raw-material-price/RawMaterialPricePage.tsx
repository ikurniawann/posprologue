import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {RawMaterialListWrapper} from './raw-material-list/RawMaterialList'

const rawMaterialBreadCrumbs: Array<PageLink> = []

const addRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material',
    path: '/master-data/raw-material/raw-material-price',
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
          path='raw-material-price'
          element={
            <>
              <PageTitle breadcrumbs={addRawMaterialBreadcrumbs}>Raw Material Price</PageTitle>
              <RawMaterialListWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/master-data/raw-material/raw-material-price' />} />
    </Routes>
  )
}

export default RawMaterialPage
