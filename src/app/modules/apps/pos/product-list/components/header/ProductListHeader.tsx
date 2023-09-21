import { ProductListScanComponent } from './ProductListScanComponent'
import { ProductListSearchComponent } from './ProductListSearchComponent'

const ProductListHeader = () => {
  // const {selected} = useListView()
  return (
    <div className='card-header border-0 pt-6'>
      <ProductListSearchComponent />
      <ProductListScanComponent />
    </div>
  )
}

export {ProductListHeader}
