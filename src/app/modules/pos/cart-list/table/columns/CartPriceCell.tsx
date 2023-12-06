import { FC, useState } from 'react'
import { IntlProvider, FormattedNumber } from 'react-intl'
import { useCartContext } from '../../core/CartProvider'
import { Cart } from '../../core/_models'

type Props = {
  cart: Cart,
}

const CartPriceCell: FC<Props> = ({ cart}) => {
  const { set_cart } = useCartContext()
  const discountAmount = ((cart.product_price! * cart.qty!) * cart.discount!) / 100;
  const discountedPercentPrice = discountAmount;
  const price_discount = cart.discount! > 0? cart.discount_type === 'percent' ? discountedPercentPrice : cart.discount! : 0
  console.log((discountedPercentPrice))
  return <>
    <span
      className='fw-bold fs-3 cursor-pointer text-hover-primary justify-center'
      data-kt-pos-element='item-total'
      onClick={() => set_cart(cart)}
    >
      <div className='text-primary'>
        <IntlProvider locale='id'>
          <FormattedNumber
            value={
              ((cart.product_price! - price_discount) * cart.qty!)
            }
          />
        </IntlProvider>
      </div>
      {price_discount! > 0 && <div className='fs-6' style={{ textDecoration: 'line-through' }}>
        <IntlProvider locale='id'>
          <FormattedNumber
            value={
              (cart.product_price || 0) * cart.qty!
            }
          />
        </IntlProvider>
      </div>}
    </span>
  </>
}

export { CartPriceCell }
