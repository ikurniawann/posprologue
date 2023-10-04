import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {ProductCategoryForm} from './components/ProductCategoryForm'

const ProductCategoryEdit = () => {
  return (
    <>
      <ProductCategoryForm />
    </>
  )
}

const ProductCategoryEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <ProductCategoryEdit />
    </DetailResponseProvider>
  )
}

export default ProductCategoryEditWrapper
