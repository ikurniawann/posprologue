import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import CartQtyForm from '../calculate/CartQtyForm'
import CartPriceForm from '../calculate/CartPriceForm'

type Props = {
  show: boolean
  closeModal: () => void
}

const CartPriceFormModal: FC<Props> = ({ show, closeModal }) => {
  return (
    <Modal show={show} onHide={closeModal}>
      <div className='modal-content'>
        <div className='modal-body'>
          <CartPriceForm />
          <div className='col-12'>
            <div className='row'>
              <div className='col-6'></div>
              <div className='col-6'>
                <div className='d-flex justify-content-end gap-3'>
                  <button className='btn btn-primary' onClick={closeModal}>Save</button>
                  <button className='btn btn-secondary' onClick={closeModal}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export { CartPriceFormModal }
