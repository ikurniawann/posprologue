import {FC} from 'react'
import {KTCard} from '../../../../../_metronic/helpers'
import {ExpiringContractListHeader} from './components/header/ExpiringContractListHeader'
import {ExpiringContractTable} from './table/ExpiringContractListTable'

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
  return <ExpiringContractListPage />
}

export default ExpiringContractListWrapper
