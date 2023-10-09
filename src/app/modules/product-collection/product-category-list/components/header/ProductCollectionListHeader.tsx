import {ProductCollectionListSearchComponent} from './ProductCollectionListSearchComponent'
import {ProductCollectionListToolbar} from './ProductCollectionListToolbar'

const ProductCollectionListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <ProductCollectionListSearchComponent />
      <div className='card-toolbar'>
        <ProductCollectionListToolbar />
      </div>
    </div>
  )
}

export {ProductCollectionListHeader}
