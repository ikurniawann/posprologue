import { FC, useState } from 'react'
import { CartQtyFormModal } from '../../components/modal/CartQtyFormModal'

type Props = {
  qty?: number
}

const CartQtyCell: FC<Props> = ({ qty }) => {
  const [showModal, setShowModal] = useState<boolean>(false)
  return <><div
    className='fw-bold text-dark fs-6 cursor-pointer text-hover-primary justify-center'
    onClick={() => setShowModal(true)}
  >
    X{' '}{qty}
  </div>
    <CartQtyFormModal
      show={showModal}
      closeModal={() => setShowModal(false)}
    />
  </>
}

export { CartQtyCell }
