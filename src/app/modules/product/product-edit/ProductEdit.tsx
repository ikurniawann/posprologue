import {useQuery} from 'react-query'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {ProductContent} from './components/ProductContent'
import {ProductHeader} from './components/ProductHeader'
import {TabProvider} from './core/TabProvider'
import {ProductFormProvider} from './core/ProductFormProvider'

const ProductEdit = () => {
  return (
    <>
      <ProductHeader />
      <ProductContent />
    </>
  )
}

const ProductEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <TabProvider>
        <ProductFormProvider>
          <ProductEdit />
        </ProductFormProvider>
      </TabProvider>
    </DetailResponseProvider>
  )
}
export default ProductEditWrapper
