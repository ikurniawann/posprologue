import {BmoRawMaterialListSearchComponent} from './BmoRawMaterialListSearchComponent'
import {BmoRawMaterialListToolbar} from './BmoRawMaterialListToolbar'

const BmoRawMaterialListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <BmoRawMaterialListSearchComponent />
      <div className='card-toolbar'>
        <BmoRawMaterialListToolbar />
      </div>
    </div>
  )
}

export {BmoRawMaterialListHeader}
