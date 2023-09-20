import {Route, Routes, Outlet, Navigate} from 'react-router-dom'
import {PageLink, PageTitle} from '../../../../_metronic/layout/core'
import {PosListWrapper} from './PosList'

const PosPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='pos'
          element={
            <>
              {/* <PageTitle breadcrumbs={[]}>POS</PageTitle> */}
              <PosListWrapper />
            </>
          }
        />
      </Route>
      <Route index element={<Navigate to='/apps/store' />} />
    </Routes>
  )
}

export default PosPage
