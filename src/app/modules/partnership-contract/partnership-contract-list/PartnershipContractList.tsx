import { FC } from 'react'
import ContractListWrapper from './contract-list/ContractList'
import ExpiringContractListWrapper from './expiring-contract-list/ExpiringContractList'

const PartnershipContractListPage: FC = () => {
  return (
    <>
      <div className='row'>
        <div className='col-4'>
          <ExpiringContractListWrapper />
        </div>
        <div className='col-8'>
          <ContractListWrapper />
        </div>
      </div>
    </>
  )
}

const PartnershipContractListWrapper: FC = () => {
  return (
    <PartnershipContractListPage />
  )
}

export default PartnershipContractListWrapper
