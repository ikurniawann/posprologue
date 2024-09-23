import {RawMaterialStockListFilter} from './RawMaterialStockListFilter'
import {RawMaterialStockListSearchComponent} from './RawMaterialStockListSearchComponent'

const RawMaterialStockListHeader = () => {
  return (
    <div className='card-header border-0 pt-6 pb-5'>
      <RawMaterialStockListSearchComponent />
      <div className='card-toolbar'>
        <RawMaterialStockListFilter />
      </div>
    </div>
  )
}

export {RawMaterialStockListHeader}
