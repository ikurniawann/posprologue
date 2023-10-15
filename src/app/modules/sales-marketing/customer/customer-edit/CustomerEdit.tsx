import { FC} from 'react'
import { CustomerForm } from './components/CustomerForm'
import { DetailResponseProvider } from '../core/DetailResponseProvider'

const CustomerEdit = () => {
  return (
    <>
      <CustomerForm />
    </>
  )
}

const CustomerEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <CustomerEdit />
    </DetailResponseProvider>
  )
}

export default CustomerEditWrapper
