import { ProductPriceListToolbar } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-list/components/header/ProductPriceListToolbar'
import {RawMaterialStockOpnameDetailListSearchComponent} from './RawMaterialStockOpnameDetailListSearchComponent'
import { RawMaterialStockOpnameFilter } from './RawMaterialStockOpnameFilter'
import { Link } from 'react-router-dom'

const RawMaterialStockOpnameDetailListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <div className='d-flex col-12 justify-content-between'>
        <ProductPriceListToolbar />
        <div className='card-toolbar'>
          <RawMaterialStockOpnameFilter />
          <Link to='/raw-material/stock-raw-material/stock-opname/add'>
            <button className='btn btn-primary btn-sm ms-5' type='button'>
              + Add Stock Opname
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export {RawMaterialStockOpnameDetailListHeader}
