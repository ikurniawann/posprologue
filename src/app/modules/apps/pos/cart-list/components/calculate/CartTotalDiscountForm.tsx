import { FC, useState } from 'react'
import { ModalProvider } from '../../../../../order/core/_ModalProvider'
import clsx from 'clsx'

const CartTotalDiscountForm: FC = () => {

  const [discountType, setDiscountType] = useState('money')

  return (
    <ModalProvider>
      <div className='row'>
        <div className='col-12'>
          <label htmlFor='name' className='form-label'>
              Discount Type
            </label>
          <div className='row mt-2'>
            <div className='col-lg-2'>
              <div
                className='position-relative overflow-hidden cursor-pointer'
                onClick={() => setDiscountType('percent')}
              >
                <label
                  className={clsx(
                    'btn btn-outline btn-outline-dashed btn-outline-default p-2 d-flex align-items-center mb-10',
                    {
                      'border-primary text-primary bi-primary': discountType === 'percent',
                      bi: discountType !== 'percent',
                    }
                  )}
                  htmlFor='kt_create_account_form_account_type_personal'
                >
                  <i className='ki-solid ki-percentage fs-3x me-5'></i>
                </label>
              </div>
            </div>

            <div className='col-lg-2'>
              <div
                className='position-relative overflow-hidden cursor-pointer'
                onClick={() => setDiscountType('money')}
              >
                <label
                  className={clsx(
                    'btn btn-outline btn-outline-dashed btn-outline-default p-2 d-flex align-items-center mb-10',
                    {
                      'border-primary text-primary bi-primary': discountType === 'money',
                      bi: discountType !== 'money',
                    }
                  )}
                  htmlFor='kt_create_account_form_account_type_personal'
                >
                  <i className='ki-solid ki-dollar fs-3x me-5'></i>
                </label>
              </div>
            </div>
          </div>
          <div className='mb-5'>
            <label htmlFor='name' className='form-label'>
              Discount Total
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

export default CartTotalDiscountForm
