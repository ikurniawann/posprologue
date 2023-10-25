import { RESP } from '@/_metronic/helpers/network/network-consts'
import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import { createAssistanceTherapist } from '../core/_requests'
import AssistanceTherapistForm from './AssistanceTherapistForm'
import { AssistanceTherapistModalHeader } from './AssistanceTherapistModalHeader'

type Props = {
  show: boolean
  closeModal: () => void
  id: string | undefined
  modal_page: string
  onSuccess: () => void
}

const AssistanceTherapistModal: FC<Props> = ({show, closeModal, id, onSuccess, modal_page}) => {
  const handleCreateAssistanceTherapist = async (body: any) => {
    try {
      const res = await createAssistanceTherapist(body)
      if (res?.response?.code === RESP.SUCCESS) {
        // showSuccessModal()
        onSuccess()
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <>
      <Modal className='modal fade' dialogClassName='modal-xl' show={show} onHide={closeModal}>
        <div className='modal-content'>
          <AssistanceTherapistModalHeader modal_page={modal_page} closeModal={closeModal} />
          <div className='modal-body scroll-y'>
            <AssistanceTherapistForm
              modal_page={modal_page}
              closeModal={closeModal}
              id={id || ''}
              handleSubmit={handleCreateAssistanceTherapist}
            />
          </div>
        </div>
      </Modal>
    </>
  )
}

export { AssistanceTherapistModal }

