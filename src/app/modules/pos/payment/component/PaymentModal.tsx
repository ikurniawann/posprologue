import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import PaymentForm from './PaymentForm'
import { PaymentModalHeader } from './PaymentModalHeader'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'

type Props = {
  show: boolean
  closeModal: () => void
}

const PaymentModal: FC<Props> = ({ show, closeModal }) => {
  return (
        <Modal show={show} dialogClassName='modal-lg' onHide={closeModal}>
          <div className='modal-content'>
            <PaymentModalHeader closeModal={closeModal} />
            <div className='modal-body'>
              <PaymentForm />
            </div>
          </div>
        </Modal>
  )
}

export { PaymentModal }
