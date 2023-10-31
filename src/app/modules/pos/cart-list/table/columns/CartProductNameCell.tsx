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
    <div 
      className='d-flex flex-column cursor-pointer' 
      onClick={() => set_cart(cart)}>
    <span 
      className='fw-bold text-gray-800 text-hover-primary fs-6 me-1'
      >
      {cart_product_name}
    </span>
    <span 
      className='text-muted text-hover-primary fs-6 me-1'>
      {cart.variant.type.charAt(0).toUpperCase() + cart.variant.type.slice(1)}{' : '}{cart.variant.variant}
    </span>
    </div>
  </>
}

export { CartProductNameCell }
