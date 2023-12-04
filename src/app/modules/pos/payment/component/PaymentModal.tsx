import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import PaymentForm from './PaymentForm'
import { PaymentModalHeader } from '../header/PaymentModalHeader'

type Props = {
  show: boolean
  closeModal: () => void
  transaction_guid: string
}

const PaymentModal: FC<Props> = ({ show, closeModal, transaction_guid }) => {
  return (
        <Modal show={show} dialogClassName='modal-lg' onHide={closeModal}>
          <div className='modal-content'>
            <PaymentModalHeader closeModal={closeModal} />
            <div className='modal-body'>
              <PaymentForm transaction_guid={transaction_guid}/>
            </div>
          </div>
        </Modal>
  )
}

export { PaymentModal }
