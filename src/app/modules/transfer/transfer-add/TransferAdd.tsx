import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { DynamicFormProvider } from '../core/DynamicFormProvider'
import { RawMaterialFormProvider } from '../core/RawMaterialFormProvider'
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
      <RawMaterialFormProvider>
        <DynamicFormProvider>
          <TransferFormProvider>
            <TransferAdd />
          </TransferFormProvider>
        </DynamicFormProvider>
      </RawMaterialFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferAddWrapper
