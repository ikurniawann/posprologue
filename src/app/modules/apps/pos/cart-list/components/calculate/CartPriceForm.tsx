import { FC, useState } from 'react'
import { ModalProvider } from '../../../../../order/core/_ModalProvider'

const CartPriceForm: FC = () => {

  return (
    <ModalProvider>
      <div className='row'>
        <div className='col-12'>
          <div className='mb-5'>
            <label htmlFor='name' className='form-label'>
              Open Price
            </label>
            <input
              type='number'
              id='open_price'
              className='form-control form-control-solid'
              placeholder='0'
            />
          </div>
        </div>
      </div>
    </ModalProvider>
  )
}

export default CartPriceForm
