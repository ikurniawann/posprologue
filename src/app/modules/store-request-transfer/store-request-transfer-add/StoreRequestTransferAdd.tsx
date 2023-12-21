import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { RawMaterialFormProvider } from '../core/RawMaterialFormProvider'
import { StoreRequestTransferForm } from './components/StoreRequestTransferForm'

const StoreRequestTransferAdd = () => {
  return (
    <>
      <StoreRequestTransferForm />
    </>
  )
}

const StoreRequestTransferAddWrapper = () => {
  return (
    <DetailResponseProvider>
      <RawMaterialFormProvider>
        <StoreRequestTransferAdd />
      </RawMaterialFormProvider>
    </DetailResponseProvider>
  )
}

export default StoreRequestTransferAddWrapper
