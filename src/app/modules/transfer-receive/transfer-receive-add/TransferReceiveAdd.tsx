import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { DynamicFormProvider } from '../core/DynamicFormProvider'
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
      <DynamicFormProvider>
        <TransferReceiveFormProvider>
          <TransferReceiveAdd />
        </TransferReceiveFormProvider>
      </DynamicFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferReceiveAddWrapper
