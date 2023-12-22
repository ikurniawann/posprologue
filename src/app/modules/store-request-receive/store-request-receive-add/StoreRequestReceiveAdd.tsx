import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { RawMaterialFormProvider } from '../core/RawMaterialFormProvider'
import { StoreRequestReceiveForm } from './components/StoreRequestReceiveForm'

const StoreRequestReceiveAdd = () => {
  return (
    <>
      <StoreRequestReceiveForm />
    </>
  )
}

const StoreRequestReceiveAddWrapper = () => {
  return (
    <DetailResponseProvider>
      <RawMaterialFormProvider>
        <StoreRequestReceiveAdd />
      </RawMaterialFormProvider>
    </DetailResponseProvider>
  )
}

export default StoreRequestReceiveAddWrapper
