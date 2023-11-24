import { DetailResponseProvider } from '../core/DetailResponseProvider'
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
        <TransferFormProvider>
          <TransferAdd />
        </TransferFormProvider>
      </RawMaterialFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferAddWrapper
