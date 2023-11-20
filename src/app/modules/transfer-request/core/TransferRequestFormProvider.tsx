import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'

type TransferRequestFormContextProps = {
  transferRequestFormValue: any
  updateTransferRequestFormValue: (formValue: any) => void
}

const transferRequestFormContextInitial: TransferRequestFormContextProps = {
  transferRequestFormValue: null,
  updateTransferRequestFormValue: () => {},
}

const TransferRequestFormContext = createContext<TransferRequestFormContextProps>(
  transferRequestFormContextInitial
)

const TransferRequestFormProvider: FC<WithChildren> = ({children}) => {
  const [transferRequestFormValue, setTransferRequestFormValue] = useState<any>(null)

  const updateTransferRequestFormValue = (newValue) => {
    setTransferRequestFormValue(newValue)
  }

  return (
    <TransferRequestFormContext.Provider
      value={{
        transferRequestFormValue,
        updateTransferRequestFormValue,
      }}
    >
      {children}
    </TransferRequestFormContext.Provider>
  )
}

const useTransferRequestForm = () => useContext(TransferRequestFormContext)

export {TransferRequestFormProvider, useTransferRequestForm}
