import {BmoProductListSearchComponent} from './BmoProductListSearchComponent'
import {BmoProductListToolbar} from './BmoProductListToolbar'

const BmoProductListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <BmoProductListSearchComponent />
      <div className='card-toolbar'>
        <BmoProductListToolbar />
      </div>
    </div>
  )
}

export {BmoProductListHeader}
