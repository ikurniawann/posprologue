import {DetailResponseProvider} from '../core/DetailResponseProvider'
import { DynamicFormProvider } from '../core/DynamicFormProvider'
import {TransferRequestFormProvider} from '../core/TransferRequestFormProvider'
import {TransferRequestForm} from './components/TransferRequestForm'

const TransferReceiveAdd = () => {
  return (
    <>
      <TransferRequestForm />
    </>
  )
}

const TransferReceiveAddWrapper = () => {
  return (
    <DetailResponseProvider>
      <DynamicFormProvider>
        <TransferRequestFormProvider>
          <TransferReceiveAdd />
        </TransferRequestFormProvider>
      </DynamicFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferReceiveAddWrapper
