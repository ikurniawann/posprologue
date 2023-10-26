import {ProductPriceListSearchComponent} from './ProductPriceListSearchComponent'
import { RawMaterialStockOpnameFilter } from './RawMaterialStockOpnameFilter'

const ProductPriceListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <ProductPriceListSearchComponent />
      <div className='card-toolbar'>
      <button className='btn btn-primary btn-sm me-5' type='button'>
          Download
        </button>
        <RawMaterialStockOpnameFilter />
      </div>
    </div>
  )
}

export {ProductPriceListHeader}
