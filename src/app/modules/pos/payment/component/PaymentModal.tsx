import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import PaymentForm from './PaymentForm'
import { PaymentModalHeader } from '../header/PaymentModalHeader'

type Props = {
  show: boolean
  closeModal: () => void
  showNoteModal: () => void
}

const PaymentModal: FC<Props> = ({ show, closeModal, showNoteModal }) => {
  return (
        <Modal show={show} dialogClassName='modal-lg' onHide={closeModal}>
          <div className='modal-content'>
            <PaymentModalHeader closeModal={closeModal} />
            <div className='modal-body'>
              <PaymentForm showNoteModal={showNoteModal}/>
            </div>
          </div>
        </Modal>
  )
}

export { PaymentModal }
