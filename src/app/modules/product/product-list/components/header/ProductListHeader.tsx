import {ProductListSearchComponent} from './ProductListSearchComponent'
import {ProductListToolbar} from './ProductListToolbar'

const ProductListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <ProductListSearchComponent />
      <div className='card-toolbar'>
        <ProductListToolbar />
      </div>
    </div>
  )
}

export {ProductListHeader}
