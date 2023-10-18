import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import OrderListWrapper from './OrderList'
import BookOrderWrapper from '../book-order/BookOrder'

const OrderPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route path='list' element={<OrderListWrapper />} />
        <Route path='book-order' element={<BookOrderWrapper />} />
        <Route index element={<Navigate to='/apps/order/list' />} />
      </Route>
    </Routes>
  )
}

export default OrderPage
