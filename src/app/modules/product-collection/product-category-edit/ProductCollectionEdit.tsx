import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {ProductCollectionForm} from './components/ProductCollectionForm'

const ProductCollectionEdit = () => {
  return (
    <>
      <ProductCollectionForm />
    </>
  )
}

const ProductCollectionEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <ProductCollectionEdit />
    </DetailResponseProvider>
  )
}

export default ProductCollectionEditWrapper
