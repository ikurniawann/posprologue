import {FC} from 'react'
import {ModalProvider} from '../../../order/core/_ModalProvider'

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
            <button className='btn btn-primary w-100'>Cash</button>
          </div>
        </div>
        <div className='col-6'>
          <div className='mb-10'>
            <label htmlFor='name' className='form-label fs-3'>
              Other Payment
            </label>
            {/* <div className='col-12 mb-5'>
              <button className='btn btn-primary w-100'>Cash</button>
            </div> */}
            <div className='col-12 mb-5'>
              <button className='btn btn-primary w-100'>QRIS / Transfer Bank</button>
            </div>
            <div className='col-12 mb-5'>
              <button className='btn btn-primary w-100'>Charge in Room</button>
            </div>
            <div className='col-12 mb-5'>
              <button className='btn btn-primary w-100'>Debit / Credit (EDC)</button>
            </div>
            <div className='col-12 mb-5'>
              <button className='btn btn-primary w-100'>Redeem Voucher</button>
            </div>
            <div className='col-12 mb-5'>
              <button className='btn btn-primary w-100'>Complimentary Voucher</button>
            </div>
          </div>
        </div>
      </div>
    </ModalProvider>
  )
}

export default PaymentForm
