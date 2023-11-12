import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {RawMaterialSupplierForm} from './components/RawMaterialSupplierForm'

const RawMaterialSupplierEdit = () => {
  return (
    <>
      <RawMaterialSupplierForm />
    </>
  )
}

const ProductCategoryEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <RawMaterialSupplierEdit />
    </DetailResponseProvider>
  )
}

export default ProductCategoryEditWrapper
