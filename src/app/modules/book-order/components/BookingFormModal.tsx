import {FC} from 'react'
import {Modal} from 'react-bootstrap'
import BookingForm from '../../order/components/BookingForm'

type Props = {
  show: boolean
  closeModal: () => void
}

const BookingFormModal: FC<Props> = ({show, closeModal}) => {
  return (
    <Modal show={show} onHide={closeModal}>
      <div className='modal-content'>
        <div className='modal-body'>
          <BookingForm />
        </div>
      </div>
    </Modal>
  )
}

export {BookingFormModal}
