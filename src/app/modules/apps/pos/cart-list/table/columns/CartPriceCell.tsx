import { FC, useState } from 'react'
import { IntlProvider, FormattedNumber } from 'react-intl'
import { useCartContext } from '../../core/CartProvider'
import { Cart } from '../../core/_models'

type Props = {
  cart: Cart,
  cart_price?: number,
  cart_price_discount?: number,
}

const CartPriceCell: FC<Props> = ({ cart, cart_price, cart_price_discount }) => {
  const { set_cart } = useCartContext()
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
              cart_price || 0
            }
          />
        </IntlProvider>
      </div>
      {cart_price_discount! > 0 && <div className='fs-6' style={{ textDecoration: 'line-through' }}>
        <IntlProvider locale='id'>
          <FormattedNumber
            value={
              cart_price_discount || 0
            }
          />
        </IntlProvider>
      </div>}
    </span>
  </>
}

export { CartPriceCell }
