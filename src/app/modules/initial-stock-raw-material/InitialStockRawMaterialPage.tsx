import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import { InitialStockRawMaterialListWrapper } from './initial-stock-raw-material-list/InitialStockRawMaterialList'

const rawMaterialBreadCrumbs: Array<PageLink> = []

const addInitialStockRawMaterialBreadcrumbs: Array<PageLink> = [
  {
    title: 'Raw Material',
    path: '/master-data/raw-material/initial-stock-raw-material',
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

const InitialStockRawMaterialPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='initial-stock-raw-material'
          element={
            <>
              <PageTitle breadcrumbs={addInitialStockRawMaterialBreadcrumbs}>Initial Stock Raw Material</PageTitle>
              <InitialStockRawMaterialListWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/master-data/raw-material/initial-stock-raw-material' />} />
    </Routes>
  )
}

export default InitialStockRawMaterialPage
