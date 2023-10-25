import { RawMaterialStockListFilter } from './RawMaterialStockListFilter'
import {ProductPriceListSearchComponent} from './ProductPriceListSearchComponent'
import {ProductPriceListToolbar} from './ProductPriceListToolbar'

const ProductPriceListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <ProductPriceListSearchComponent />
      <div className='card-toolbar'>
        <ProductPriceListToolbar />
        <RawMaterialStockListFilter />
      </div>
    </div>
  )
}

export {ProductPriceListHeader}
