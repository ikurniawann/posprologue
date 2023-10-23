import {AssistanceTherapistListSearchComponent} from './AssistanceTherapistListSearchComponent'
import {AssistanceTherapistListToolbar} from './AssistanceTherapistListToolbar'

const AssistanceTherapistListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <AssistanceTherapistListSearchComponent />
      <div className='card-toolbar'>
        <AssistanceTherapistListToolbar />
      </div>
    </div>
  )
}

export {AssistanceTherapistListHeader}
