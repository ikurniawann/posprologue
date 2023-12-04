import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useEffect, useState} from 'react'

type AssistanceTherapistFormContextProps = {
  assistanceTherapistFormValid: boolean
  assistanceTherapistFormValue: any
  assistanceTherapistListValue: any[]
  updateAssistanceTherapistFormValid: (isValid: boolean) => void
  updateAssistanceTherapistFormValue: (formValue: any) => void
  updateAssistanceTherapistListValue: (formValue: any[]) => void
  modalPage: string
  showAssistanceTherapistModal: boolean
  handleAdd: (modalPage: string) => void
  closeAdd: () => void
}

const assistanceTherapistFormContextInitial: AssistanceTherapistFormContextProps = {
  assistanceTherapistFormValid: false,
  assistanceTherapistFormValue: null,
  assistanceTherapistListValue: [],
  updateAssistanceTherapistFormValid: () => {},
  updateAssistanceTherapistFormValue: () => {},
  updateAssistanceTherapistListValue: () => {},
  modalPage: '',
  showAssistanceTherapistModal: false,
  handleAdd: () => {},
  closeAdd: () => {},
}

const AssistanceTherapistFormContext = createContext<AssistanceTherapistFormContextProps>(
  assistanceTherapistFormContextInitial
)

const AssistanceTherapistFormProvider: FC<WithChildren> = ({children}) => {
  const [assistanceTherapistFormValid, setAssistanceTherapistFormValid] = useState<boolean>(false)
  const [assistanceTherapistFormValue, setAssistanceTherapistFormValue] = useState<any>(null)
  const [assistanceTherapistListValue, setAssistanceTherapistListValue] = useState<any[]>([])
  const [modalPage, setModalPage] = useState<string>('')
  const [showAssistanceTherapistModal, setShowAssistanceTherapistModal] = useState<boolean>(false)

  const updateAssistanceTherapistFormValue = (newValue) => {
    setAssistanceTherapistFormValue(newValue)
  }

  const updateAssistanceTherapistListValue = (newValue) => {
    setAssistanceTherapistListValue(newValue)
  }

  const updateAssistanceTherapistFormValid = (isValid) => {
    setAssistanceTherapistFormValid(isValid)
  }

  const handleAdd = (modalPage: string) => {
    setModalPage(modalPage)
    setShowAssistanceTherapistModal(true)
  }

  const closeAdd = () => {
    setShowAssistanceTherapistModal(false)
  }

  useEffect(() => {
    if (!showAssistanceTherapistModal) {
      setAssistanceTherapistFormValue(null)
      setAssistanceTherapistListValue([])
    }
  }, [showAssistanceTherapistModal])

  return (
    <AssistanceTherapistFormContext.Provider
      value={{
        assistanceTherapistFormValid,
        assistanceTherapistFormValue,
        assistanceTherapistListValue,
        updateAssistanceTherapistFormValid,
        updateAssistanceTherapistFormValue,
        updateAssistanceTherapistListValue,
        showAssistanceTherapistModal,
        modalPage,
        handleAdd,
        closeAdd,
      }}
    >
      {children}
    </AssistanceTherapistFormContext.Provider>
  )
}

const useAssistanceTherapistForm = () => useContext(AssistanceTherapistFormContext)

export {AssistanceTherapistFormProvider, useAssistanceTherapistForm}
