import {StoreRequestApprovalListSearchComponent} from './StoreRequestApprovalListSearchComponent'
import {StoreRequestApprovalListToolbar} from './StoreRequestApprovalListToolbar'

const StoreRequestApprovalListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <StoreRequestApprovalListSearchComponent />
      <div className='card-toolbar'>
        <StoreRequestApprovalListToolbar />
      </div>
    </div>
  )
}

export {StoreRequestApprovalListHeader}
