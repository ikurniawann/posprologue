import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { DynamicFormProvider } from '../core/DynamicFormProvider'
import { TransferFormProvider } from '../core/TransferFormProvider'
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
        <TransferFormProvider>
          <TransferAdd />
        </TransferFormProvider>
      </DynamicFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferAddWrapper
