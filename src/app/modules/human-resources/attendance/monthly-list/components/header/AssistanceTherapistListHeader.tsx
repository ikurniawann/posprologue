import { FC } from 'react'
import {AssistanceTherapistListSearchComponent} from './AssistanceTherapistListSearchComponent'
import {AssistanceTherapistListToolbar} from './AssistanceTherapistListToolbar'

type Props = {
  show: boolean
  closeModal: () => void
  outlet_id: string | undefined
  onSuccess: () => void
}

const AssistanceTherapistListHeader: FC = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <AssistanceTherapistListSearchComponent />
      {/* <div className='card-toolbar'>
        <AssistanceTherapistListToolbar />
      </div> */}
    </div>
  )
}

export {AssistanceTherapistListHeader}
