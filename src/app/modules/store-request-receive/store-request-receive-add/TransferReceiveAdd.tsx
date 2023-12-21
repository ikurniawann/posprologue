import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { RawMaterialFormProvider } from '../core/RawMaterialFormProvider'
import { TransferReceiveFormProvider } from '../core/TransferReceiveFormProvider'
import { TransferReceiveForm } from './components/TransferReceiveForm'

const TransferReceiveAdd = () => {
  return (
    <>
      <TransferReceiveForm />
    </>
  )
}

const TransferReceiveAddWrapper = () => {
  return (
    <DetailResponseProvider>
      <RawMaterialFormProvider>
        <TransferReceiveFormProvider>
          <TransferReceiveAdd />
        </TransferReceiveFormProvider>
      </RawMaterialFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferReceiveAddWrapper
