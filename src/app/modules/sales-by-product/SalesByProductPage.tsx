import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import JournalHistoryListWrapper from './sales-by-product-list/SalesByProductList'
const productCategoriesBreadcrumbs: Array<PageLink> = [
  {
    title: 'Report',
    path: '',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
  {
    title: 'Sales',
    path: '',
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


const JournalHistoryPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/sales-by-product/list'
          element={
            <>
              <PageTitle breadcrumbs={productCategoriesBreadcrumbs}>
                Journal History
              </PageTitle>
              <JournalHistoryListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/sales-by-product/list' />} />
      </Route>
    </Routes>
  )
}

export default JournalHistoryPage
