import {RESP} from '@/_metronic/helpers/network/network-consts'
import {isAxiosError} from 'axios'
import {FC} from 'react'
import {Modal} from 'react-bootstrap'
import {toast} from 'react-toastify'
import BookingForm from '../../order/components/BookingForm'
import {useBookingFormState} from '../../order/core/FormStateProvider'
import {createOrder} from '../../order/core/_requests'

type Props = {
  show: boolean
  closeModal: () => void
  outlet_id: string | undefined
  onSuccess: () => void
}

const BookingFormModal: FC<Props> = ({show, closeModal, outlet_id, onSuccess}) => {
  const {setIsLoading} = useBookingFormState()
  const handleCreateOrder = async (body: any) => {
    try {
      const res = await createOrder(body)
      if (res?.response?.code === RESP.SUCCESS) {
        // showSuccessModal()
        onSuccess()
        return
      }

      toast.error(res?.response?.message_id)
    } catch (error) {
      // console.error(error)
      if (isAxiosError(error)) {
        const message = error.response?.data?.response?.message_id
        console.log(error.response)
        toast.error(message)
      }
    } finally {
      setIsLoading(false)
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
