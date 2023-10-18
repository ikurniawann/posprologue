import { FC } from 'react'
import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { PartnershipContractFormPage } from './components/PartnershipContractForm'
import { OutletContractFormProvider } from './core/OutletContractFormProvider'

const EditPartnershipContractPage: FC = () => {
  return (
    <>
      <PartnershipContractFormPage />
    </>
  )
}

const EditPartnershipContractWrapper: FC = () => {
  return (
    <DetailResponseProvider>
      <OutletContractFormProvider>
        <EditPartnershipContractPage />
      </OutletContractFormProvider>
    </DetailResponseProvider>
  )
}

export default EditPartnershipContractWrapper
