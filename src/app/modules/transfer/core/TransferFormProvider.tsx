import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'

type TransferFormContextProps = {
  transferDropdownRequestFormValue: any
  transferDropdownSourceFormValue: any
  updateTransferDropdownRequestFormValue: (formValue: any) => void
  updateTransferDropdownSourceFormValue: (formValue: any) => void
}

const transferRequestFormContextInitial: TransferFormContextProps = {
  transferDropdownRequestFormValue: null,
  transferDropdownSourceFormValue: null,
  updateTransferDropdownRequestFormValue: () => {},
  updateTransferDropdownSourceFormValue: () => {},
}

const TransferRequestFormContext = createContext<TransferFormContextProps>(
  transferRequestFormContextInitial
)

const TransferRequestFormProvider: FC<WithChildren> = ({children}) => {
  const [transferDropdownRequestFormValue, setTransferDropdownRequestFormValue] =
    useState<any>(null)
  const [transferDropdownSourceFormValue, setTransferDropdownSourceFormValue] = useState<any>(null)

  const updateTransferDropdownRequestFormValue = (newValue) => {
    setTransferDropdownRequestFormValue(newValue)
  }

  const updateTransferDropdownSourceFormValue = (newValue) => {
    setTransferDropdownSourceFormValue(newValue)
  }

  return (
    <TransferRequestFormContext.Provider
      value={{
        transferDropdownRequestFormValue,
        updateTransferDropdownRequestFormValue,
        transferDropdownSourceFormValue,
        updateTransferDropdownSourceFormValue,
      }}
    >
      {children}
    </TransferRequestFormContext.Provider>
  )
}

const useTransferRequestForm = () => useContext(TransferRequestFormContext)

export {TransferRequestFormProvider, useTransferRequestForm}
