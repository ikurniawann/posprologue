import { ProductListScanComponent } from './ProductListScanComponent'
import { ProductListSearchComponent } from './ProductListSearchComponent'

const ProductListHeader = () => {
  // const {selected} = useListView()
  return (
    <div className='row mb-5'>
      <ProductListSearchComponent />
      <ProductListScanComponent />
    </div>
  )
}

export {ProductListHeader}
