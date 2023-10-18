import { FC } from 'react'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import ContractListPage from './contract-list/ContractList'
import ExpiringContractListPage from './expiring-contract-list/ExpiringContractList'

const PartnershipContractListPage: FC = () => {
  return (
    <>
      <div className='row'>
        <div className='col-4'>
          <ExpiringContractListPage />
        </div>
        <div className='col-8'>
          <ContractListPage />
        </div>
      </div>
    </>
  )
}

const PartnershipContractListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <PartnershipContractListPage />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default PartnershipContractListWrapper
