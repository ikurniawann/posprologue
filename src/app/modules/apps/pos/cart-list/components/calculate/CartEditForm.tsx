import { FC, useState } from 'react'
import { ModalProvider } from '../../../../../order/core/_ModalProvider'
import clsx from 'clsx'
import { useCartContext } from '../../core/CartProvider'

const CartEditForm: FC = () => {

  const [discountType, setDiscountType] = useState('money')
  const { set_cart } = useCartContext()

  const [qty, setQty] = useState<number>(1)

  const plusQty = () => {
    setQty(qty + 1)
  }

  const minQty = () => {
    if (qty === 1) {
      return;
    }
    setQty(qty - 1)
  }

  return (
    <ModalProvider>
      <div className='row'>
        <div className='col-6'>
          <div className='mb-5'>
            <label htmlFor='name' className='form-label'>
              Quantity
            </label>
            <td className='pe-0'>
              <div
                className='position-relative d-flex align-items-center'
                data-kt-dialer='true'
                data-kt-dialer-min={1}
                data-kt-dialer-max={10}
                data-kt-dialer-step={1}
                data-kt-dialer-decimals={0}
              >
                <button
                  type='button'
                  className='btn btn-icon btn-sm btn-light btn-icon-gray-400'
                  data-kt-dialer-control='decrease'
                  onClick={minQty}
                >
                  <i className='ki-duotone ki-minus fs-3x' />
                </button>
                <input
                  type='text'
                  className='form-control border-0 text-center px-0 fs-3 fw-bold text-gray-800 w-30px'
                  data-kt-dialer-control='input'
                  placeholder=''
                  name='manageBudget'
                  value={qty}
                  defaultValue={1}
                />
                <button
                  type='button'
                  className='btn btn-icon btn-sm btn-light btn-icon-gray-400'
                  data-kt-dialer-control='increase'
                  onClick={plusQty}
                >
                  <i className='ki-duotone ki-plus fs-3x' />
                </button>
              </div>
            </td>
          </div>
        </div>
        <div className='col-6'>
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
              Discount
            </label>
            <input
              type='number'
              id='open_price'
              className='form-control form-control-solid'
              placeholder='0'
            />
          </div>
        </div>
        <div className='col-12'>
          <div className='row'>
            <div className='col-6'></div>
            <div className='col-6'>
              <div className='d-flex justify-content-end gap-3'>
                <button className='btn btn-primary' onClick={() => set_cart(undefined!)}>Save</button>
                <button className='btn btn-secondary' onClick={() => set_cart(undefined!)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalProvider>
  )
}

export default CartEditForm
