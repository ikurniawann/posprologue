import {FC} from 'react'
import {Modal} from 'react-bootstrap'
import {useAuth} from '../../auth'
import BookingForm from '../../order/components/BookingForm'

type Props = {
  show: boolean
  closeModal: () => void
}

const BookingFormModal: FC<Props> = ({show, closeModal}) => {
  const {currentUser} = useAuth()
  return (
    <Modal show={show} onHide={closeModal}>
      <div className='modal-content'>
        <div className='modal-body'>
          <BookingForm
            outlet_id={currentUser?.detail_data?.outlet?.outlet_id || ''}
            handleSubmit={(values) => {}}
          />
        </div>
      </div>
    </Modal>
  )
}

export {BookingFormModal}
