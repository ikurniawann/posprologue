import { WithChildren } from '@/_metronic/helpers'
import { createContext, FC, useContext, useState } from 'react'

type UserManagementFormContextProps = {
  userManagementFormValid: boolean
  userManagementFormValue: any
  updateUserManagementFormValid: (isValid: boolean) => void
  updateUserManagementFormValue: (formValue: any) => void
}

const userManagementFormContextInitial: UserManagementFormContextProps = {
  userManagementFormValid: false,
  userManagementFormValue: null,
  updateUserManagementFormValid: () => {},
  updateUserManagementFormValue: () => {},
}

const UserManagementFormContext = createContext<UserManagementFormContextProps>(
  userManagementFormContextInitial
)

const UserManagementFormProvider: FC<WithChildren> = ({children}) => {
  const [userManagementFormValid, setUserManagementFormValid] = useState<boolean>(false)
  const [userManagementFormValue, setUserManagementFormValue] = useState<any>(null)

  const updateUserManagementFormValue = (newValue) => {
    setUserManagementFormValue(newValue)
  }

  const updateUserManagementFormValid = (isValid) => {
    setUserManagementFormValid(isValid)
  }

  return (
    <UserManagementFormContext.Provider
      value={{
        userManagementFormValid,
        userManagementFormValue,
        updateUserManagementFormValid,
        updateUserManagementFormValue,
      }}
    >
      {children}
    </UserManagementFormContext.Provider>
  )
}

const useUserManagementForm = () => useContext(UserManagementFormContext)

export { UserManagementFormProvider, useUserManagementForm }

