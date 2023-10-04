import {ProductCategoryListSearchComponent} from './ProductCategoryListSearchComponent'
import {ProductCategoryListToolbar} from './ProductCategoryListToolbar'

const ProductCategoryListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <ProductCategoryListSearchComponent />
      <div className='card-toolbar'>
        <ProductCategoryListToolbar />
      </div>
    </div>
  )
}

export {ProductCategoryListHeader}
