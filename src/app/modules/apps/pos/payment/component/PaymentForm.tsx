import { FC } from 'react'
import { ModalProvider } from '../../../../order/core/_ModalProvider'

const PaymentForm: FC = () => {

  return (
    <ModalProvider>
      <div className='row'>
        <div className='col-6'>
          <div className='mb-5'>
            <label htmlFor='name' className='form-label'>
              Cash
            </label>
            <input
              type='text'
              id='note'
              className='form-control form-control-solid'
              placeholder='50.000'
            />
          </div>
          <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>CASH</button>
              </div>
        </div>
        <div className='col-6'>
          <div className='mb-10'>
            <label htmlFor='name' className='form-label fs-3'>
              Other Payment
            </label>
            <div className='col-12 mb-5'>
                  <button className='btn btn-success w-100'>Split Payment</button>
              </div>
            <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>GOPAY</button>
              </div>
            <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>OVO</button>
              </div>
            <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>VOUCHER</button>
              </div>
            <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>SHOPEEPAY</button>
              </div>
          </div>
        </div>
      </div>
    </ModalProvider>
  )
}

export default PaymentForm
