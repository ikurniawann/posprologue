import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
import {AssistanceTherapistListFilter} from './AssistanceTherapistListFilter'
import {FC} from 'react'
import {useAssistanceTherapistForm} from '../../../core/AssistanceTherapistFormProvider'

type Props = {
  show: boolean
  closeModal: () => void
  outlet_id: string | undefined
  onSuccess: () => void
}

const AssistanceTherapistListToolbar: FC = () => {
  const {handleAdd} = useAssistanceTherapistForm()
  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <AssistanceTherapistListFilter />

      <Link to='#' className='link-primary'>
        <button type='button' className='btn btn-primary ms-5' onClick={() => handleAdd('Add')}>
          <KTIcon iconName='plus' className='fs-2' />
          Add Perbantuan Therapist
        </button>
      </Link>
    </div>
  )
}

export {AssistanceTherapistListToolbar}
