import { WithChildren } from '@/_metronic/helpers'
import { createContext, FC, useContext, useState } from 'react'

type TransferReceiveFormContextProps = {
  transferDropdownRequestFormValue: any
  transferDropdownSourceFormValue: any
  transferDropdownDestinationFormValue: any
  updateTransferDropdownRequestFormValue: (formValue: any) => void
  updateTransferDropdownSourceFormValue: (formValue: any) => void
  updateTransferDropdownDestinationFormValue: (formValue: any) => void
}

const transferReceiveFormContextInitial: TransferReceiveFormContextProps = {
  transferDropdownRequestFormValue: null,
  transferDropdownSourceFormValue: null,
  transferDropdownDestinationFormValue: null,
  updateTransferDropdownRequestFormValue: () => {},
  updateTransferDropdownSourceFormValue: () => {},
  updateTransferDropdownDestinationFormValue: () => {},
}

const TransferReceiveFormContext = createContext<TransferReceiveFormContextProps>(
  transferReceiveFormContextInitial
)

const TransferReceiveFormProvider: FC<WithChildren> = ({children}) => {
  const [transferDropdownRequestFormValue, setTransferDropdownRequestFormValue] =
    useState<any>(null)
  const [transferDropdownSourceFormValue, setTransferDropdownSourceFormValue] = useState<any>(null)
  const [transferDropdownDestinationFormValue, setTransferDropdownDestinationFormValue] =
    useState<any>(null)

  const updateTransferDropdownRequestFormValue = (newValue) => {
    setTransferDropdownRequestFormValue(newValue)
  }

  const updateTransferDropdownSourceFormValue = (newValue) => {
    setTransferDropdownSourceFormValue(newValue)
  }

  const updateTransferDropdownDestinationFormValue = (newValue) => {
    setTransferDropdownDestinationFormValue(newValue)
  }

  return (
    <TransferReceiveFormContext.Provider
      value={{
        transferDropdownRequestFormValue,
        updateTransferDropdownRequestFormValue,
        transferDropdownSourceFormValue,
        updateTransferDropdownSourceFormValue,
        transferDropdownDestinationFormValue,
        updateTransferDropdownDestinationFormValue,
      }}
    >
      {children}
    </TransferReceiveFormContext.Provider>
  )
}

const useTransferReceiveForm = () => useContext(TransferReceiveFormContext)

export { TransferReceiveFormProvider, useTransferReceiveForm }

