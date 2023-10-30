import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
import {AssistanceTherapistListFilter} from './AssistanceTherapistListFilter'
import {FC} from 'react'

type Props = {
  show: boolean
  closeModal: () => void
  outlet_id: string | undefined
  onSuccess: () => void
}

const AssistanceTherapistListToolbar: FC = () => {
  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <AssistanceTherapistListFilter />

      <Link to='#' className='link-primary'>
        <button type='button' className='btn btn-primary ms-5'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Perbantuan Therapist
        </button>
      </Link>
    </div>
  )
}

export {AssistanceTherapistListToolbar}
