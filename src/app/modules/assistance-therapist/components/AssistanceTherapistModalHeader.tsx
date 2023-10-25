import { KTIcon } from '@/_metronic/helpers'
import { FC } from 'react'

type Props = {
  closeModal: () => void
  modal_page: string
}

const AssistanceTherapistModalHeader: FC<Props> = ({closeModal, modal_page}) => {

  return (
    <div className='modal-header'>
      <h2 className='fw-bolder'>{modal_page} Perbantuan Therapist</h2>

      <div
        className='btn btn-icon btn-sm btn-active-icon-primary'
        data-kt-users-modal-action='close'
        onClick={closeModal}
        style={{cursor: 'pointer'}}
      >
        <KTIcon iconName='cross' className='fs-1' />
      </div>
    </div>
  )
}

export { AssistanceTherapistModalHeader }

