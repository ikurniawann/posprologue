import { FC } from 'react'
import { KTCard } from '../../../../../_metronic/helpers'
import { ExpiringContractQueryRequestProvider } from '../../core/ExpiringContractQueryRequestProvider'
import { ExpiringContractQueryResponseProvider } from '../../core/ExpiringContractQueryResponseProvider'
import { ExpiringContractListHeader } from './components/header/ExpiringContractListHeader'
import { ExpiringContractTable } from './table/ExpiringContractListTable'

const ExpiringContractListPage: FC = () => {
  return (
    <>
      <KTCard>
        <ExpiringContractListHeader />
        <ExpiringContractTable />
      </KTCard>
    </>
  )
}

const ExpiringContractListWrapper: FC = () => {
  return (
    <ExpiringContractQueryRequestProvider>
      <ExpiringContractQueryResponseProvider>
        <ExpiringContractListPage />
      </ExpiringContractQueryResponseProvider>
    </ExpiringContractQueryRequestProvider>
  )
}

export default ExpiringContractListWrapper
