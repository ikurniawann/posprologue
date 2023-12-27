import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Outlet, Route, Routes} from 'react-router-dom'
import {RatingByOrderWrapper} from './rating-by-order-list/RatingByOrderList'
import {RatingByTherapistDetailWrapper} from './rating-therapist-detail/RatingByTherapistDetail'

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

const ratingByTherapistDetailBreadcrumbs: Array<PageLink> = [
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
  {
    title: 'Rating by Therapist List',
    path: '/report/rating-by-therapist/list',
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
        <Route
          path='rating-by-therapist/:id'
          element={
            <>
              <PageTitle breadcrumbs={ratingByTherapistDetailBreadcrumbs}>
                Rating by Therapist List Detail
              </PageTitle>
              <RatingByTherapistDetailWrapper />
            </>
          }
        />
      </Route>
    </Routes>
  )
}

export default RatingByTherapist
