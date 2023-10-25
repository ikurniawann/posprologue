import {ProductPriceListSearchComponent} from './ProductPriceListSearchComponent'
import {ProductPriceListToolbar} from './ProductPriceListToolbar'
import { RawMaterialStockOpnameFilter } from './RawMaterialStockOpnameFilter'

const ProductPriceListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <ProductPriceListSearchComponent />
      <div className='card-toolbar'>
        <ProductPriceListToolbar />
        <RawMaterialStockOpnameFilter />
      </div>
    </div>
  )
}

export {ProductPriceListHeader}
