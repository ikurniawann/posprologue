import { WithChildren } from '@/_metronic/helpers'
import { createContext, FC, useContext, useState } from 'react'

type TransferFormContextProps = {
  transferDropdownDestinationFormValue: any
  transferDropdownSourceFormValue: any
  updateTransferDropdownDestinationFormValue: (formValue: any) => void
  updateTransferDropdownSourceFormValue: (formValue: any) => void
}

const transferFormContextInitial: TransferFormContextProps = {
  transferDropdownDestinationFormValue: null,
  transferDropdownSourceFormValue: null,
  updateTransferDropdownDestinationFormValue: () => {},
  updateTransferDropdownSourceFormValue: () => {},
}

const TransferFormContext = createContext<TransferFormContextProps>(transferFormContextInitial)

const TransferFormProvider: FC<WithChildren> = ({children}) => {
  const [transferDropdownDestinationFormValue, setTransferDropdownDestinationFormValue] =
    useState<any>(null)
  const [transferDropdownSourceFormValue, setTransferDropdownSourceFormValue] = useState<any>(null)

  const updateTransferDropdownDestinationFormValue = (newValue) => {
    setTransferDropdownDestinationFormValue(newValue)
  }

  const updateTransferDropdownSourceFormValue = (newValue) => {
    setTransferDropdownSourceFormValue(newValue)
  }

  return (
    <TransferFormContext.Provider
      value={{
        transferDropdownDestinationFormValue,
        updateTransferDropdownDestinationFormValue,
        transferDropdownSourceFormValue,
        updateTransferDropdownSourceFormValue,
      }}
    >
      {children}
    </TransferFormContext.Provider>
  )
}

const useTransferForm = () => useContext(TransferFormContext)

export { TransferFormProvider, useTransferForm }

