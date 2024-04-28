import {ProductionRawMaterialInHouseListSearchComponent} from './ProductionRawMaterialInHouseListSearchComponent'
import {ProductionRawMaterialInHouseListToolbar} from './ProductionRawMaterialInHouseListToolbar'

const ProductionRawMaterialInHouseListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <ProductionRawMaterialInHouseListSearchComponent />
      <div className='card-toolbar'>
        <ProductionRawMaterialInHouseListToolbar />
      </div>
    </div>
  )
}

export {ProductionRawMaterialInHouseListHeader}
