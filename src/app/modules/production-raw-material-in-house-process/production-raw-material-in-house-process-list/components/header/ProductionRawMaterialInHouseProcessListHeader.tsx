import {ProductionRawMaterialInHouseProcessListSearchComponent} from './ProductionRawMaterialInHouseProcessListSearchComponent'
import {ProductionRawMaterialInHouseProcessListToolbar} from './ProductionRawMaterialInHouseProcessListToolbar'

const ProductionRawMaterialInHouseProcessListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <ProductionRawMaterialInHouseProcessListSearchComponent />
      <div className='card-toolbar'>
        <ProductionRawMaterialInHouseProcessListToolbar />
      </div>
    </div>
  )
}

export {ProductionRawMaterialInHouseProcessListHeader}
