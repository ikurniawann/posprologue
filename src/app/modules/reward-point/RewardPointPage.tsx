import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import RewardPointListWrapper from './reward-point-list/RewardPointList'
import RewardPointEditWrapper from './reward-point-edit/RewardPointEdit'
const rewardPointsBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/crm/rule/reward-point/list',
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

const addRewardPointsBreadcrumbs: Array<PageLink> = [
  {
    title: 'CRM',
    path: '/crm/rule/reward-point/list',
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
    title: 'Reward Point',
    path: '/crm/rule/reward-point/list',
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

const RewardPointPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/rule/reward-point/list'
          element={
            <>
              <PageTitle breadcrumbs={rewardPointsBreadcrumbs}>
                Reward Point List
              </PageTitle>
              <RewardPointListWrapper />
            </>
          }
        />
        <Route
          path='/rule/reward-point/add'
          element={
            <>
              <PageTitle breadcrumbs={addRewardPointsBreadcrumbs}>Add Reward Point</PageTitle>
              <RewardPointEditWrapper />
            </>
          }
        />
        <Route
          path='/rule/reward-point/edit/:id'
          element={
            <>
              <PageTitle breadcrumbs={addRewardPointsBreadcrumbs}>Edit Reward Point</PageTitle>
              <RewardPointEditWrapper />
            </>
          }
        />
        <Route
          path='/rule/reward-point/detail/:id'
          element={
            <>
              <PageTitle breadcrumbs={addRewardPointsBreadcrumbs}> Reward Point Detail</PageTitle>
              <RewardPointEditWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/crm/rule/reward-point/list' />} />
      </Route>
    </Routes>
  )
}

export default RewardPointPage
