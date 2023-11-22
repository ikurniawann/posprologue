import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { DynamicFormProvider } from '../core/DynamicFormProvider'
import { TransferRequestFormProvider } from '../core/TransferFormProvider'
import { TransferForm } from './components/TransferForm'

const TransferAdd = () => {
  return (
    <>
      <TransferForm />
    </>
  )
}

const TransferAddWrapper = () => {
  return (
    <DetailResponseProvider>
      <DynamicFormProvider>
        <TransferRequestFormProvider>
          <TransferAdd />
        </TransferRequestFormProvider>
      </DynamicFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferAddWrapper
