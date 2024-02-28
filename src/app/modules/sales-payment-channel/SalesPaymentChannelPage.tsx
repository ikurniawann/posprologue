import {PageLink, PageTitle} from '@/_metronic/layout/core'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import {SalesPaymentChannelListWrapper} from './sales-payment-channel-list/SalesPaymentChannelList'

const paymentChannelBreadcrumbs: Array<PageLink> = [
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
    title: 'Revenue',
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

const SalesPaymentChannelPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='/sales-payment-channel/list'
          element={
            <>
              <PageTitle breadcrumbs={paymentChannelBreadcrumbs}>
                Revenue by Payment Channel
              </PageTitle>
              <SalesPaymentChannelListWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/sales-payment-channel/list' />} />
      </Route>
    </Routes>
  )
}

export default SalesPaymentChannelPage
