import { FC} from 'react'
import { VoucherForm } from './components/VoucherForm'
import { DetailResponseProvider } from '../core/DetailResponseProvider'

const VoucherEdit = () => {
  return (
    <>
      <VoucherForm />
    </>
  )
}

const VoucherEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <VoucherEdit />
    </DetailResponseProvider>
  )
}

export default VoucherEditWrapper
