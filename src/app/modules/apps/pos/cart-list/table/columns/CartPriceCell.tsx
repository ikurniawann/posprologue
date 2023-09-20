import { FC } from 'react'

type Props = {
  cart_price?: number
}

const CartPriceCell: FC<Props> = ({ cart_price }) => (
  <span
    className='fw-bold text-primary fs-2 cursor-pointer text-hover-primary justify-center'
    data-kt-pos-element='item-total'
  >
    {cart_price}
  </span>
)

export { CartPriceCell }
