import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'

type OutletFormContextProps = {
  generalInformationFormValid: boolean
  generalInformationFormValue: any
  organizationFormValid: boolean
  organizationFormValue: any
  configurationFormValid: boolean
  configurationFormValue: any
  updateGeneralInformationFormValid: (isValid: boolean) => void
  updateGeneralInformationFormValue: (formValue: any) => void
  updateOrganizationFormValid: (isValid: boolean) => void
  updateOrganizationFormValue: (formValue: any) => void
  updateConfigurationFormValid: (isValid: boolean) => void
  updateConfigurationFormValue: (formValue: any) => void
}

const initialFormVariant: Array<any> = [
  {
    variantType: undefined,
    variants: [],
    sku: '',
    barcode: '',
  },
]

const productFormContextInitial: OutletFormContextProps = {
  generalInformationFormValid: false,
  generalInformationFormValue: null,
  organizationFormValid: false,
  organizationFormValue: null,
  configurationFormValid: false,
  configurationFormValue: null,
  updateGeneralInformationFormValid: () => {},
  updateGeneralInformationFormValue: () => {},
  updateOrganizationFormValid: () => {},
  updateOrganizationFormValue: () => {},
  updateConfigurationFormValid: () => {},
  updateConfigurationFormValue: () => {},
}

const OutletFormContext = createContext<OutletFormContextProps>(productFormContextInitial)

const OutletFormProvider: FC<WithChildren> = ({children}) => {
  const [generalInformationFormValid, setGeneralInformationFormValid] = useState<boolean>(false)
  const [generalInformationFormValue, setGeneralInformationFormValue] = useState<any>(null)
  const [organizationFormValid, setOrganizationFormValid] = useState<boolean>(false)
  const [organizationFormValue, setOrganizationFormValue] = useState<any>(null)
  const [configurationFormValid, setConfigurationFormValid] = useState<boolean>(false)
  const [configurationFormValue, setConfigurationFormValue] = useState<any>(null)

  const updateGeneralInformationFormValue = (newValue) => {
    setGeneralInformationFormValue(newValue)
  }

  const updateGeneralInformationFormValid = (isValid) => {
    setGeneralInformationFormValid(isValid)
  }

  const updateOrganizationFormValue = (newValue) => {
    setOrganizationFormValue(newValue)
  }

  const updateOrganizationFormValid = (isValid) => {
    setOrganizationFormValid(isValid)
  }

  const updateConfigurationFormValue = (newValue) => {
    setConfigurationFormValue(newValue)
  }

  const updateConfigurationFormValid = (isValid) => {
    setConfigurationFormValid(isValid)
  }

  return (
    <OutletFormContext.Provider
      value={{
        generalInformationFormValid,
        generalInformationFormValue,
        organizationFormValid,
        organizationFormValue,
        configurationFormValid,
        configurationFormValue,
        updateGeneralInformationFormValid,
        updateGeneralInformationFormValue,
        updateOrganizationFormValid,
        updateOrganizationFormValue,
        updateConfigurationFormValid,
        updateConfigurationFormValue,
      }}
    >
      {children}
    </OutletFormContext.Provider>
  )
}

const useOutletForm = () => useContext(OutletFormContext)

export {OutletFormProvider, useOutletForm}
