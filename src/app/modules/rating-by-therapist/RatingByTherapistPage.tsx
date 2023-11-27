import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Outlet, Route, Routes} from 'react-router-dom'
import {RatingByOrderWrapper} from './rating-by-order-list/RatingByOrderList'

const ratingByTherapistBreadcrumbs: Array<PageLink> = [
  {
    title: 'Rating by Therapist',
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

const RatingByTherapist = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='rating-by-therapist/list'
          element={
            <>
              <PageTitle breadcrumbs={ratingByTherapistBreadcrumbs}>
                Rating by Therapist List
              </PageTitle>
              <RatingByOrderWrapper />
            </>
          }
        />
      </Route>
    </Routes>
  )
}

export default RatingByTherapist
