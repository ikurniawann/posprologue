import {FC} from 'react'

type Props = {
  cart_product_name?: string
}

const CartProductNameCell: FC<Props> = ({cart_product_name}) => (
  <span className='fw-bold text-gray-800 cursor-pointer text-hover-primary fs-6 me-1'>{cart_product_name}</span>
)

export {CartProductNameCell}
