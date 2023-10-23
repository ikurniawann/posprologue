import {RESP} from '@/_metronic/helpers/network/network-consts'
import {FC} from 'react'
import {Modal} from 'react-bootstrap'
import BookingForm from '../../order/components/BookingForm'
import {createOrder} from '../../order/core/_requests'

type Props = {
  show: boolean
  closeModal: () => void
  outlet_id: string | undefined
  onSuccess: () => void
}

const BookingFormModal: FC<Props> = ({show, closeModal, outlet_id, onSuccess}) => {
  const handleCreateOrder = async (body: any) => {
    try {
      const res = await createOrder(body)
      if (res?.response?.code === RESP.SUCCESS) {
        // showSuccessModal()
        onSuccess()
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Modal show={show} onHide={closeModal}>
      <div className='modal-content'>
        <div className='modal-body'>
          <BookingForm outlet_id={outlet_id || ''} handleSubmit={handleCreateOrder} />
        </div>
      </div>
    </Modal>
  )
}

export {BookingFormModal}
