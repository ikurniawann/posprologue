import {StoreRequestTransferListSearchComponent} from './StoreRequestTransferListSearchComponent'
import {StoreRequestTransferListToolbar} from './StoreRequestTransferListToolbar'

const StoreRequestTransferListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <StoreRequestTransferListSearchComponent />
      <div className='card-toolbar'>
        <StoreRequestTransferListToolbar />
      </div>
    </div>
  )
}

export {StoreRequestTransferListHeader}
