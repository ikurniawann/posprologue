import {InHouseRawMaterialListSearchComponent} from './InHouseRawMaterialListSearchComponent'
import {InHouseRawMaterialListToolbar} from './InHouseRawMaterialListToolbar'

const InHouseRawMaterialListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <InHouseRawMaterialListSearchComponent />
      <div className='card-toolbar'>
        <InHouseRawMaterialListToolbar />
      </div>
    </div>
  )
}

export {InHouseRawMaterialListHeader}
