import { WithChildren } from '@/_metronic/helpers'
import { createContext, FC, useContext, useState } from 'react'

type AssistanceTherapistFormContextProps = {
  assistanceTherapistFormValid: boolean
  assistanceTherapistFormValue: any
  assistanceTherapistListValue: any[]
  updateAssistanceTherapistFormValid: (isValid: boolean) => void
  updateAssistanceTherapistFormValue: (formValue: any) => void
  updateAssistanceTherapistListValue: (formValue: any[]) => void
}

const assistanceTherapistFormContextInitial: AssistanceTherapistFormContextProps = {
  assistanceTherapistFormValid: false,
  assistanceTherapistFormValue: null,
  assistanceTherapistListValue: [],
  updateAssistanceTherapistFormValid: () => {},
  updateAssistanceTherapistFormValue: () => {},
  updateAssistanceTherapistListValue: () => {},
}

const AssistanceTherapistFormContext = createContext<AssistanceTherapistFormContextProps>(
  assistanceTherapistFormContextInitial
)

const AssistanceTherapistFormProvider: FC<WithChildren> = ({children}) => {
  const [assistanceTherapistFormValid, setAssistanceTherapistFormValid] = useState<boolean>(false)
  const [assistanceTherapistFormValue, setAssistanceTherapistFormValue] = useState<any>(null)
  const [assistanceTherapistListValue, setAssistanceTherapistListValue] = useState<any[]>([])

  const updateAssistanceTherapistFormValue = (newValue) => {
    setAssistanceTherapistFormValue(newValue)
  }

  const updateAssistanceTherapistListValue = (newValue) => {
    setAssistanceTherapistListValue(newValue)
  }

  const updateAssistanceTherapistFormValid = (isValid) => {
    setAssistanceTherapistFormValid(isValid)
  }

  return (
    <AssistanceTherapistFormContext.Provider
      value={{
        assistanceTherapistFormValid,
        assistanceTherapistFormValue,
        assistanceTherapistListValue,
        updateAssistanceTherapistFormValid,
        updateAssistanceTherapistFormValue,
        updateAssistanceTherapistListValue,
      }}
    >
      {children}
    </AssistanceTherapistFormContext.Provider>
  )
}

const useAssistanceTherapistForm = () => useContext(AssistanceTherapistFormContext)

export { AssistanceTherapistFormProvider, useAssistanceTherapistForm }

