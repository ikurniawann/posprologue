import {StoreRequestListSearchComponent} from './StoreRequestListSearchComponent'
import {StoreRequestListToolbar} from './StoreRequestListToolbar'

const StoreRequestListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <StoreRequestListSearchComponent />
      <div className='card-toolbar'>
        <StoreRequestListToolbar />
      </div>
    </div>
  )
}

export {StoreRequestListHeader}
