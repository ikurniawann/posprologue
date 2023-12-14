import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import CartNoteForm from '../form/CartNoteForm'

type Props = {
  show: boolean
  closeModal: () => void
}

const CartNoteFormModal: FC<Props> = ({ show, closeModal }) => {
  return (
    <Modal show={show} onHide={closeModal}>
      <div className='modal-content'>
        <div className='modal-body'>
          <CartNoteForm closeModal={closeModal}/>
        </div>
      </div>
    </Modal>
  )
}

export { CartNoteFormModal }
