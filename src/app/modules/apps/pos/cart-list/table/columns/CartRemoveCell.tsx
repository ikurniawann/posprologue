import { FC } from 'react'
import { Cart } from '../../core/_models'
import { useCartContext } from '../../core/CartProvider'

type Props = {
  cart?: Cart
}

const CartRemoveCell: FC<Props> = ({ cart }) => {
   
  const {remove_data} = useCartContext()

  const deleteItem = () => {
      remove_data(cart!);
  }

  return <button
    onClick={deleteItem}
    type='button'
    className='btn btn-icon btn-sm btn-light btn-icon-gray-400 me-3'
    data-kt-dialer-control='increase'
  >
    <i className="ki-solid ki-cross-square fs-2x" />
  </button>
}

export { CartRemoveCell }
