import { FC } from 'react'
import { Cart } from '../../core/_models'
import { useCartContext } from '../../core/CartProvider'

type Props = {
  cart: Cart,
  cart_product_name?: string
}

const CartProductNameCell: FC<Props> = ({ cart, cart_product_name }) => {
  const { set_cart } = useCartContext()

  return <>
    <span 
      className='fw-bold text-gray-800 cursor-pointer text-hover-primary fs-6 me-1'
      onClick={() => set_cart(cart)}>
      {cart_product_name}
    </span>
  </>
}

export { CartProductNameCell }
