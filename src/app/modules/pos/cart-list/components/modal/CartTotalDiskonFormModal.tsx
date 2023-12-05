import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import CartTotalDiscountForm from '../calculate/CartTotalDiscountForm'

type Props = {
  show: boolean
  closeModal: () => void
}

const CartTotalDiscountFormModal: FC<Props> = ({ show, closeModal }) => {

  return (
    <Modal show={show} onHide={closeModal}>
      <div className='modal-content'>
        <div className='modal-body'>
          <CartTotalDiscountForm closeModal={closeModal} />
        </div>
      </div>
    </Modal>
  )
}

export { CartTotalDiscountFormModal }
