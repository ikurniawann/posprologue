import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import OrderListWrapper from './OrderList'

const OrderPage = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route path='list' element={<OrderListWrapper />} />
        <Route index element={<Navigate to='/apps/order/list' />} />
      </Route>
    </Routes>
  )
}

export default OrderPage
