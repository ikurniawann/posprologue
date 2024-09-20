import {ProductPriceListToolbar} from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-list/components/header/ProductPriceListToolbar'
import {ProductPriceListSearchComponent} from './ProductPriceListSearchComponent'
import {RawMaterialStockOpnameFilter} from './RawMaterialStockOpnameFilter'
import {Link} from 'react-router-dom'

const ProductPriceListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <div className='d-flex col-12 justify-content-between align-items-center'>
        <ProductPriceListToolbar />
        <div className='card-toolbar'>
          <RawMaterialStockOpnameFilter />
          <Link to='/raw-material/stock-raw-material/stock-opname/add' className='h-100'>
            <button className='btn btn-primary ms-5' type='button'>
              + Add Stock Opname
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export {ProductPriceListHeader}
