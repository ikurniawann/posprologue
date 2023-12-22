import {StoreRequestReceiveListSearchComponent} from './StoreRequestReceiveListSearchComponent'
import {StoreRequestReceiveListToolbar} from './StoreRequestReceiveListToolbar'

const StoreRequestReceiveListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <StoreRequestReceiveListSearchComponent />
      <div className='card-toolbar'>
        <StoreRequestReceiveListToolbar />
      </div>
    </div>
  )
}

export {StoreRequestReceiveListHeader}
