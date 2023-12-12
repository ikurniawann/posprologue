import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import OrderListWrapper from './OrderList'
import BookOrderWrapper from '../book-order/BookOrder'
import {PageTitle} from '@/_metronic/layout/core'

const orderBreadcrumbs = [
  {
    title: 'Order',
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

const bookOrderBreadcrumbs = [
  {
    title: 'Book Order',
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

const OrderPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='list'
          element={
            <>
              <PageTitle breadcrumbs={orderBreadcrumbs}>Order List</PageTitle>
              <OrderListWrapper />
            </>
          }
        />
        <Route
          path='book-order'
          element={
            <>
              <PageTitle breadcrumbs={bookOrderBreadcrumbs}>Book Order List</PageTitle>
              <BookOrderWrapper />
            </>
          }
        />
        <Route index element={<Navigate to='/apps/order/list' />} />
      </Route>
    </Routes>
  )
}

export default OrderPage
