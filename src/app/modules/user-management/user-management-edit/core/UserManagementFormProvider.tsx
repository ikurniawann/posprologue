import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useMemo, useState} from 'react'
import {MenuAccess} from './_model'

type UserManagementFormContextProps = {
  userManagementFormValid: boolean
  userManagementFormValue: any
  updateUserManagementFormValid: (isValid: boolean) => void
  updateUserManagementFormValue: (formValue: any) => void
  accesses: MenuAccess[]
  updateAccesses: (accesses: MenuAccess[]) => void
}

const userManagementFormContextInitial: UserManagementFormContextProps = {
  userManagementFormValid: false,
  userManagementFormValue: null,
  updateUserManagementFormValid: () => {},
  updateUserManagementFormValue: () => {},
  accesses: [],
  updateAccesses: () => {},
}

const UserManagementFormContext = createContext<UserManagementFormContextProps>(
  userManagementFormContextInitial
)

const UserManagementFormProvider: FC<WithChildren> = ({children}) => {
  const [userManagementFormValid, setUserManagementFormValid] = useState<boolean>(false)
  const [userManagementFormValue, setUserManagementFormValue] = useState<any>(null)
  const [accesses, setAccesses] = useState<MenuAccess[]>([])

  const memoizedAccesses = useMemo(() => accesses, [accesses])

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
        accesses: memoizedAccesses,
        updateAccesses: setAccesses,
      }}
    >
      {children}
    </UserManagementFormContext.Provider>
  )
}

const useUserManagementForm = () => useContext(UserManagementFormContext)

export {UserManagementFormProvider, useUserManagementForm}
