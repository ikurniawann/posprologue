import { FC} from 'react'
import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { VoucherCategoryForm } from './components/VoucherCategoryForm'

const VoucherCategoryEdit = () => {
  return (
    <>
      <VoucherCategoryForm />
    </>
  )
}

const VoucherCategoryEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <VoucherCategoryEdit />
    </DetailResponseProvider>
  )
}

export default VoucherCategoryEditWrapper
