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
    <DetailResponseProvider>
      <ContractEmployeeEdit />
    </DetailResponseProvider>
  )
}

export default ContractEmployeeEditWrapper
