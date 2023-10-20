import { AuthProvider } from '@/app/modules/auth/core/Auth'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {ContractEmployeeForm} from './components/ContractEmployeeForm'

const ContractEmployeeEdit = () => {
  return (
    <>
      <ContractEmployeeForm />
    </>
  )
}

const ContractEmployeeEditWrapper = () => {
  return (
    <AuthProvider>
    <DetailResponseProvider>
      <ContractEmployeeEdit />
    </DetailResponseProvider>
    </AuthProvider>
  )
}

export default ContractEmployeeEditWrapper
