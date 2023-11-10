import {RawMaterialSupplierListSearchComponent} from './RawMaterialSupplierListSearchComponent'
import {RawMaterialSupplierListToolbar} from './RawMaterialSupplierListToolbar'

const RawMaterialSupplierListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <RawMaterialSupplierListSearchComponent />
      <div className='card-toolbar'>
        <RawMaterialSupplierListToolbar />
      </div>
    </div>
  )
}

export {RawMaterialSupplierListHeader}
