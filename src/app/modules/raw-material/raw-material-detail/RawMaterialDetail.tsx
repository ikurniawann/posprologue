import {AuthProvider} from '@/app/modules/auth/core/Auth'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {RawMaterialForm} from './components/RawMaterialForm'

const RawMaterialDetail = () => {
  return (
    <>
      <RawMaterialForm />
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
