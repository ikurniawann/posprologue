import {FC, useMemo, useState} from 'react'
import {ModalProvider} from '../../../../order/core/_ModalProvider'
import clsx from 'clsx'
import { useCartContext } from '../../core/CartProvider'
import { formatRupiah, removeDots } from '@/app/utils'

type Props = {
  closeModal: () => void
}

const CartTotalDiscountForm: FC<Props> = ({ closeModal }) => {
  const [discountType, setDiscountType] = useState('percentage')
  const [discountTotal, setDiscountTotal] = useState(0)
  const { calculate, set_discount_total } = useCartContext()

  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(discountTotal?.toString() || '0'))
    return discountType === 'amount' ? formatRupiah(inNum ?? 0) : discountTotal
  }, [discountTotal, discountType])

  const handleDiscount = (event) => {
    let value = parseFloat(event.target.value?.replaceAll('.', ''))
     if(isNaN(value)) {
      value = 0
    }
    let price = value
    if (price) {
      try {
        const product_price = (calculate.grand_total)
        if (price > product_price) {
          price = product_price
        }
      } catch (error) {
        price = 0
      }
    } else {
      price = 0
    }

    const percent = value > 100 ? 100 : value

    set_discount_total(discountType === 'percentage' ? percent : price, discountType)
    setDiscountTotal(discountType === 'percentage' ? percent : price)
  }

  const handleDiscountType = (type: string) => {

    setDiscountType(type)

    if (type === 'percentage') {

      if (discountTotal > 100) {
        setDiscountTotal(0)
        set_discount_total(0, discountType)
      }

    } else {

      setDiscountTotal(0)
      set_discount_total(0, discountType)

    }

  }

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
                onClick={() => handleDiscountType('percentage')}
              >
                <label
                  className={clsx(
                    'btn btn-outline btn-outline-dashed btn-outline-default p-2 d-flex align-items-center mb-10',
                    {
                      'border-primary text-primary bi-primary': discountType === 'percentage',
                      bi: discountType !== 'percentage',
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
                onClick={() => handleDiscountType('amount')}
              >
                <label
                  className={clsx(
                    'btn btn-outline btn-outline-dashed btn-outline-default p-2 d-flex align-items-center mb-10',
                    {
                      'border-primary text-primary bi-primary': discountType === 'amount',
                      bi: discountType !== 'amount',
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
              id='discount_total'
              className='form-control form-control-solid'
              placeholder='0'
              value={getValue}
              onChange={handleDiscount}
            />
          </div>
        </div>
        <div className='col-12'>
            <div className='row'>
              <div className='col-6'/>
              <div className='col-6'>
                <div className='d-flex justify-content-end gap-3'>
                  <button className='btn btn-primary' onClick={closeModal}>Save</button>
                  <button className='btn btn-secondary' onClick={closeModal}>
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

export default CartTotalDiscountForm
