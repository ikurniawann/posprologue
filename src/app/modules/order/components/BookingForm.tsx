import {FC, useState} from 'react'
import GuestForm from './GuestForm'
import clsx from 'clsx'
import {ModalProvider} from '../core/_ModalProvider'
import WalkInForm from './WalkInForm'
import {useParams} from 'react-router-dom'
import {useBookOrder} from '../../book-order/core/BookOrderProvider'

type Props = {
  outlet_id: string
  handleSubmit: (value: any) => void
}
const BookingForm: FC<Props> = ({outlet_id, handleSubmit}) => {
  const [bookingType, setBookingType] = useState('guest')
  const {outlet} = useBookOrder()

  return (
    <>
      <div className='row mt-2'>
        <div className='col-12 mb-8'>
          <h2>{outlet?.outlet_name}</h2>
        </div>
        <div className='col-lg-6'>
          <div
            className='position-relative overflow-hidden cursor-pointer'
            onClick={() => setBookingType('walkin')}
          >
            <label
              className={clsx(
                'btn btn-outline btn-outline-dashed btn-outline-default p-7 d-flex align-items-center mb-10',
                {
                  'border-primary text-primary bi-primary': bookingType === 'walkin',
                  bi: bookingType !== 'walkin',
                }
              )}
              htmlFor='kt_create_account_form_account_type_personal'
            >
              <i className='bi-person-fill fs-3x me-5'></i>

              <span className='d-block fw-bold text-start'>
                <span className='fw-bolder d-block fs-4'>Walk In</span>
              </span>
            </label>
          </div>
        </div>

        <div className='col-lg-6'>
          <div
            className='position-relative overflow-hidden cursor-pointer'
            onClick={() => setBookingType('guest')}
          >
            <label
              className={clsx(
                'btn btn-outline btn-outline-dashed btn-outline-default p-7 d-flex align-items-center mb-10',
                {
                  'border-primary text-primary bi-primary': bookingType === 'guest',
                  bi: bookingType !== 'guest',
                }
              )}
              htmlFor='kt_create_account_form_account_type_personal'
            >
              <i className='bi-door-closed-fill fs-3x me-5'></i>

              <span className='d-block fw-bold text-start'>
                <span className='fw-bolder d-block fs-4'>Tamu Hotel</span>
              </span>
            </label>
          </div>
        </div>
      </div>
      {bookingType === 'guest' && (
        <GuestForm key='guest' outlet_id={outlet_id} handleSubmit={handleSubmit} />
      )}
      {bookingType === 'walkin' && (
        <WalkInForm key='walkin' outlet_id={outlet_id} handleSubmit={handleSubmit} />
      )}
    </>
  )
}

export default BookingForm
