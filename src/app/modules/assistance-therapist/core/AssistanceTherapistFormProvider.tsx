import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'

type AssistanceTherapistFormContextProps = {
  assistanceTherapistFormValid: boolean
  assistanceTherapistFormValue: any
  updateAssistanceTherapistFormValid: (isValid: boolean) => void
  updateAssistanceTherapistFormValue: (formValue: any) => void
}

const assistanceTherapistFormContextInitial: AssistanceTherapistFormContextProps = {
  assistanceTherapistFormValid: false,
  assistanceTherapistFormValue: null,
  updateAssistanceTherapistFormValid: () => {},
  updateAssistanceTherapistFormValue: () => {},
}

const AssistanceTherapistFormContext = createContext<AssistanceTherapistFormContextProps>(assistanceTherapistFormContextInitial)

const AssistanceTherapistFormProvider: FC<WithChildren> = ({children}) => {
  const [assistanceTherapistFormValid, setAssistanceTherapistFormValid] = useState<boolean>(false)
  const [assistanceTherapistFormValue, setAssistanceTherapistFormValue] = useState<any>(null)

  const updateAssistanceTherapistFormValue = (newValue) => {
    setAssistanceTherapistFormValue(newValue)
  }

  const updateAssistanceTherapistFormValid = (isValid) => {
    setAssistanceTherapistFormValid(isValid)
  }

  return (
    <AssistanceTherapistFormContext.Provider
      value={{
        assistanceTherapistFormValid,
        assistanceTherapistFormValue,
        updateAssistanceTherapistFormValid,
        updateAssistanceTherapistFormValue,
      }}
    >
      {children}
    </AssistanceTherapistFormContext.Provider>
  )
}

const useAssistanceTherapistForm = () => useContext(AssistanceTherapistFormContext)

export {AssistanceTherapistFormProvider, useAssistanceTherapistForm}
