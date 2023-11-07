import {FC} from 'react'
import {UserManagementFormPage} from './components/UserManagementForm'
import {DetailResponseProvider} from './core/DetailResponseProvider'
import {UserManagementFormProvider} from './core/UserManagementFormProvider'

const EditUserManagementPage: FC = () => {
  return (
    <>
      <UserManagementFormPage />
    </>
  )
}

const EditUserManagementWrapper: FC = () => {
  return (
    <DetailResponseProvider>
      <UserManagementFormProvider>
        <EditUserManagementPage />
      </UserManagementFormProvider>
    </DetailResponseProvider>
  )
}

export default EditUserManagementWrapper