import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {EmployeeForm} from './components/EmployeeForm'

const EmployeeEdit = () => {
  return (
    <>
      <EmployeeForm />
    </>
  )
}

const EmployeeEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <EmployeeEdit />
    </DetailResponseProvider>
  )
}

export default EmployeeEditWrapper
