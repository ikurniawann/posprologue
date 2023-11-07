import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Outlet, Route, Routes} from 'react-router-dom'
import {RatingByOrderWrapper} from './rating-by-order-list/RatingByOrderList'

const ratingByOrderBreadcrumbs: Array<PageLink> = [
  {
    title: 'Rating by Order',
    path: '#',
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

const RatingByOrderPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='rating-by-order/list'
          element={
            <>
              <PageTitle breadcrumbs={ratingByOrderBreadcrumbs}>Rating by Order List</PageTitle>
              <RatingByOrderWrapper />
            </>
          }
        />
      </Route>
    </Routes>
  )
}

export default RatingByOrderPage
