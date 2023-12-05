import { toAbsoluteUrl } from '@/_metronic/helpers'
import clsx from 'clsx'
import { FC, useState } from 'react'
import SVG from 'react-inlinesvg'
import GuestForm from './GuestForm'
import WalkInForm from './WalkInForm'

type Props = {
  outlet_id: string
  handleSubmit: (value: any) => void
}
const BookingForm: FC<Props> = ({outlet_id, handleSubmit}) => {
  const [bookingType, setBookingType] = useState('guest')

  return (
    <>
      <div className='row mt-10'>
        <div className='col-lg-6'>
          <div
            className='position-relative overflow-hidden cursor-pointer'
            onClick={() => setBookingType('walkin')}
          >
            <label
              className={clsx(
                'btn btn-outline btn-outline btn-outline-default p-4 d-flex align-items-center justify-content-center mb-10',
                {
                  'border-info text-info': bookingType === 'walkin',
                  bi: bookingType !== 'walkin',
                }
              )}
              htmlFor='kt_create_account_form_account_type_personal'
            >
              <SVG
                className='fs-3x me-3'
                src={toAbsoluteUrl(
                  bookingType === 'walkin'
                    ? '/media/svg/orders/ri_hotel_enable.svg'
                    : '/media/svg/orders/ri_hotel_disable.svg'
                )}
              />

              <span className='d-block fw-bold text-start'>
                <span className='d-block fs-4'>Walk In</span>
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
                'btn btn-outline btn-outline btn-outline-default p-4 d-flex align-items-center justify-content-center mb-10',
                {
                  'border-info text-info': bookingType === 'guest',
                  bi: bookingType !== 'guest',
                }
              )}
              htmlFor='kt_create_account_form_account_type_personal'
            >
              <SVG
                className='fs-3x me-3'
                src={toAbsoluteUrl(
                  bookingType === 'guest'
                    ? '/media/svg/orders/unlock_enable.svg'
                    : '/media/svg/orders/unlock_disable.svg'
                )}
              />

              <span className='d-block fw-bold text-start'>
                <span className='d-block fs-4'>Tamu Hotel</span>
              </span>
            </label>
          </div>
        </div>
      </div>
      {bookingType === 'guest' && <GuestForm outlet_id={outlet_id} handleSubmit={handleSubmit} />}
      {bookingType === 'walkin' && <WalkInForm outlet_id={outlet_id} handleSubmit={handleSubmit} />}
    </>
  )
}

export default BookingForm
