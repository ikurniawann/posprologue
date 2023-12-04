import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import PaymentNoteForm from './PaymentNoteForm'
import { PaymentNoteModalHeader } from '../header/PaymentNoteModalHeader'

type Props = {
  show: boolean
  closeModal: () => void
  closeModalPayment: () => void
}

const PaymentNoteModal: FC<Props> = ({ show, closeModal, closeModalPayment }) => {
  return (
    <Modal show={show} dialogClassName='modal-lg' onHide={closeModal}>
      <div className='modal-content'>
        <PaymentNoteModalHeader
          closeModal={closeModal}
          closeModalPayment={closeModalPayment} />
        <div className='modal-body'>
          <PaymentNoteForm />
        </div>
      </div>
    </Modal>
  )
}

export { PaymentNoteModal }
