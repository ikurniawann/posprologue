import {DetailResponseProvider} from '../core/DetailResponseProvider'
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
      <TransferRequestFormProvider>
        <TransferRequestAdd />
      </TransferRequestFormProvider>
    </DetailResponseProvider>
  )
}

export default TransferRequestAddWrapper
