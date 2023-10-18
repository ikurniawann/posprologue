import { FC } from 'react'
import { KTCard } from '../../../../../_metronic/helpers'
import { ContractQueryRequestProvider } from '../../core/ContractQueryRequestProvider'
import { ContractQueryResponseProvider } from '../../core/ContractQueryResponseProvider'
import { ContractListHeader } from './components/header/ContractListHeader'
import { ContractTable } from './table/ContractListTable'

const ContractListPage: FC = () => {
  return (
    <>
      <KTCard>
        <ContractListHeader />
        <ContractTable />
      </KTCard>
    </>
  )
}

const ContractListWrapper: FC = () => {
    return (
      <ContractQueryRequestProvider>
        <ContractQueryResponseProvider>
        <ContractListPage />
        </ContractQueryResponseProvider>
      </ContractQueryRequestProvider>
    )
  }
  
  export default ContractListWrapper
