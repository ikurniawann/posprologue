import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {RawMaterialSupplierForm} from './components/RawMaterialSupplierForm'

const RawMaterialSupplierEdit = () => {
  return (
    <>
      <RawMaterialSupplierForm />
    </>
  )
}

const RawMaterialSupplierEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <RawMaterialSupplierEdit />
    </DetailResponseProvider>
  )
}

export default RawMaterialSupplierEditWrapper
