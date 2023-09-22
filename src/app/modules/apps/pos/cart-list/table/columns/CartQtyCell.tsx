import { FC, useState } from 'react'
import { Cart } from '../../core/_models'
import { useCartContext } from '../../core/CartProvider'

type Props = {
  cart: Cart,
  qty?: number
}

const CartQtyCell: FC<Props> = ({ cart, qty }) => {
  const { set_cart } = useCartContext()
  return <><div
    className='fw-bold text-dark fs-6 cursor-pointer text-hover-primary justify-center'
    onClick={() => set_cart(cart)}
  >
    X{' '}{qty}
  </div>
  </>
}

export { CartQtyCell }
