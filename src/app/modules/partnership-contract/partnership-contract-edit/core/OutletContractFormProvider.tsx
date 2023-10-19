import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'

type OutletContractFormContextProps = {
  partnershipContractFormValid: boolean
  partnershipContractFormValue: any
  updatePartnershipContractFormValid: (isValid: boolean) => void
  updatePartnershipContractFormValue: (formValue: any) => void
}

const outletContractFormContextInitial: OutletContractFormContextProps = {
  partnershipContractFormValid: false,
  partnershipContractFormValue: null,
  updatePartnershipContractFormValid: () => {},
  updatePartnershipContractFormValue: () => {},
}

const OutletContractFormContext = createContext<OutletContractFormContextProps>(outletContractFormContextInitial)

const OutletContractFormProvider: FC<WithChildren> = ({children}) => {
  const [partnershipContractFormValid, setPartnershipContractFormValid] = useState<boolean>(false)
  const [partnershipContractFormValue, setPartnershipContractFormValue] = useState<any>(null)

  const updatePartnershipContractFormValue = (newValue) => {
    setPartnershipContractFormValue(newValue)
  }

  const updatePartnershipContractFormValid = (isValid) => {
    setPartnershipContractFormValid(isValid)
  }

  return (
    <OutletContractFormContext.Provider
      value={{
        partnershipContractFormValid,
        partnershipContractFormValue,
        updatePartnershipContractFormValid,
        updatePartnershipContractFormValue,
      }}
    >
      {children}
    </OutletContractFormContext.Provider>
  )
}

const useOutletContractForm = () => useContext(OutletContractFormContext)

export {OutletContractFormProvider, useOutletContractForm}
