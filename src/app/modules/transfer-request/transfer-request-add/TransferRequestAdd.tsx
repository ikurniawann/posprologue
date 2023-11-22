import {DetailResponseProvider} from '../core/DetailResponseProvider'
import { DynamicFormProvider } from '../core/DynamicFormProvider'
import {TransferRequestFormProvider} from '../core/TransferRequestFormProvider'
import {TransferRequestForm} from './components/TransferRequestForm'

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
      <DynamicFormProvider>
        <TransferRequestFormProvider>
          <TransferRequestAdd />
        </TransferRequestFormProvider>
      </DynamicFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferRequestAddWrapper
