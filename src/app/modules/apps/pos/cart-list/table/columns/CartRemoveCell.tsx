import { FC } from 'react'
import { Cart } from '../../core/_models'

type Props = {
  cart?: Cart
}

const CartRemoveCell: FC<Props> = ({ cart }) => (
  <button
    type='button'
    className='btn btn-icon btn-sm btn-light btn-icon-gray-400 me-3'
    data-kt-dialer-control='increase'
  >
    <i className="ki-solid ki-cross-square fs-2x" />
  </button>
)

export { CartRemoveCell }
