import {FC} from 'react'
import BookingForm from './components/BookingForm'
import {PageTitle} from '../../../../_metronic/layout/core'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'

const OrderPage: FC = () => {
  return (
    <>
      <div className='container'>
        <div className='row justify-content-center my-5 gap-5'>
          <div className='col-12 d-flex justify-content-center'>
            <img src={toAbsoluteUrl('/media/logos/logo-alaya.png')} className='w-200px img-fluid' />
          </div>
          <div className='col-12 col-md-6'>
            <div className='card py-4 px-5'>
              <div className='text-center'>
                <h1 className='fw-bolder mt-4'>Booking Reservation</h1>
                <p className='text-gray-600'>
                  Anda berada di <b className='text-gray-800'>Outlet Hotel Vio Pasteur</b>
                </p>
              </div>
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

const OrderWrapper: FC = () => {
  return (
    <>
      <OrderPage />
    </>
  )
}

export default OrderWrapper
