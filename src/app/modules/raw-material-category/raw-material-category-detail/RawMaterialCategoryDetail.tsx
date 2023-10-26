import {AuthProvider} from '@/app/modules/auth/core/Auth'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {RawMaterialCategoryForm} from './components/RawMaterialCategoryForm'

const RawMaterialDetail = () => {
  return (
    <>
      <RawMaterialCategoryForm />
    </>
  )
}

const RawMaterialDetailWrapper = () => {
  return (
    <AuthProvider>
      <DetailResponseProvider>
        <RawMaterialDetail />
      </DetailResponseProvider>
    </AuthProvider>
  )
}

export default RawMaterialDetailWrapper
