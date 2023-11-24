import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { RawMaterialFormProvider } from '../core/RawMaterialFormProvider'
import { TransferRequestFormProvider } from '../core/TransferRequestFormProvider'
import { TransferRequestForm } from './components/TransferRequestForm'

const TransferRequestAdd = () => {
  return (
    <>
      <TransferRequestForm />
    </>
  )
}

const TransferRequestAddWrapper = () => {
  return (
    <DetailResponseProvider>
      <RawMaterialFormProvider>
          <TransferRequestFormProvider>
            <TransferRequestAdd />
          </TransferRequestFormProvider>
      </RawMaterialFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferRequestAddWrapper
